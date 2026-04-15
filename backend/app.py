from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import uuid
import json
import os

app = Flask(__name__)
CORS(app)

DB_PATH = os.path.join(os.path.dirname(__file__), "matchcircle.db")


# ---------------------------------------------------------------------------
# DB helpers
# ---------------------------------------------------------------------------

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    c = conn.cursor()

    c.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id          TEXT PRIMARY KEY,
            name        TEXT NOT NULL,
            age         INTEGER,
            pronouns    TEXT,
            location    TEXT,
            looking_for TEXT,   -- JSON array e.g. ["Friends","Dating"]
            bio         TEXT,
            interests   TEXT,   -- JSON array e.g. ["Coffee","Music"]
            is_seed     INTEGER DEFAULT 0,
            created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    c.execute("""
        CREATE TABLE IF NOT EXISTS quiz_answers (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id     TEXT NOT NULL,
            vibe        TEXT,
            group_size  TEXT,
            energy      TEXT,
            social_goal TEXT,
            availability TEXT,
            created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    """)

    c.execute("""
        CREATE TABLE IF NOT EXISTS circles (
            id              INTEGER PRIMARY KEY AUTOINCREMENT,
            name            TEXT,
            user_id         TEXT,
            members         TEXT,   -- JSON array of user IDs
            shared_activity TEXT,
            created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    c.execute("""
        CREATE TABLE IF NOT EXISTS surveys (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id      TEXT,
            fatigue      INTEGER,
            satisfaction INTEGER,
            comfort      INTEGER,
            authenticity INTEGER,
            feedback     TEXT,
            created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Seed fake users once
    c.execute("SELECT COUNT(*) FROM users WHERE is_seed = 1")
    if c.fetchone()[0] == 0:
        seed_users = [
            {
                "id": str(uuid.uuid4()),
                "name": "Alex",
                "age": 22,
                "pronouns": "he/him",
                "location": "Concordia University",
                "looking_for": ["Friends"],
                "bio": "CS major who loves a good book and weekend hikes. Always down for coffee chats!",
                "interests": ["Coffee", "Books", "Hiking"],
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Jordan",
                "age": 21,
                "pronouns": "they/them",
                "location": "McGill University",
                "looking_for": ["Friends", "Dating"],
                "bio": "Art student exploring the city through my camera lens. Love live music and gallery hopping.",
                "interests": ["Music", "Art", "Coffee"],
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Sam",
                "age": 23,
                "pronouns": "she/her",
                "location": "Concordia University",
                "looking_for": ["Friends"],
                "bio": "Grad student and amateur chef. Music is life, coffee is fuel. Let's explore new cafes!",
                "interests": ["Coffee", "Music", "Gaming"],
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Casey",
                "age": 22,
                "pronouns": "he/him",
                "location": "McGill University",
                "looking_for": ["Friends", "Dating"],
                "bio": "English major with a theater minor. Bookworm who loves deep conversations and the arts.",
                "interests": ["Books", "Art", "Music"],
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Riley",
                "age": 24,
                "pronouns": "she/her",
                "location": "Concordia University",
                "looking_for": ["Friends"],
                "bio": "Psychology major passionate about human connection. Coffee shop enthusiast.",
                "interests": ["Coffee", "Hiking", "Books"],
            },
        ]
        for u in seed_users:
            c.execute(
                """INSERT INTO users
                   (id, name, age, pronouns, location, looking_for, bio, interests, is_seed)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)""",
                (
                    u["id"], u["name"], u["age"], u["pronouns"], u["location"],
                    json.dumps(u["looking_for"]), u["bio"], json.dumps(u["interests"]),
                ),
            )

    conn.commit()
    conn.close()


# ---------------------------------------------------------------------------
# Utility
# ---------------------------------------------------------------------------

def _get_match_reasons(members):
    """Generate human-readable reasons why these members were matched."""
    all_interests = []
    for m in members:
        all_interests.extend(m.get("interests", []))

    freq = {}
    for interest in all_interests:
        freq[interest] = freq.get(interest, 0) + 1

    common = [k for k, v in sorted(freq.items(), key=lambda x: -x[1]) if v >= 2]

    reasons = []
    if common:
        reasons.append(f"Shared love of {' & '.join(common[:2])}")
    reasons.append("Similar energy levels and social goals")
    reasons.append("Low-pressure first meetup style")
    reasons.append("Compatible availability windows")
    return reasons


def _pick_circle_name(vibe=None):
    names = {
        "Chill Coffee":  "Coffee & Conversations Circle",
        "Game Night":    "Game Night Crew",
        "Trivia":        "Trivia & Coffee Circle",
        "Outdoor Walk":  "Outdoor & Adventure Circle",
        "Dinner":        "Dinner & Stories Circle",
        "Live Music":    "Live Music Lovers Circle",
    }
    activities = {
        "Chill Coffee":  "Coffee tasting at a local café",
        "Game Night":    "Board game night at a cozy spot",
        "Trivia":        "Trivia Night at Local Café",
        "Outdoor Walk":  "Sunrise walk in a nearby park",
        "Dinner":        "Shared dinner at a neighbourhood restaurant",
        "Live Music":    "Live music show + drinks",
    }
    name = names.get(vibe, "Coffee & Trivia Circle")
    activity = activities.get(vibe, "Trivia Night at Local Café")
    return name, activity


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "MatchCircle API is running"})


@app.route("/api/register", methods=["POST"])
def register():
    """Create a new user profile. Returns the generated user_id."""
    data = request.get_json(force=True)
    user_id = str(uuid.uuid4())

    conn = get_db()
    try:
        conn.execute(
            """INSERT INTO users (id, name, age, pronouns, location, looking_for, bio, interests)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                user_id,
                data.get("name", ""),
                data.get("age"),
                data.get("pronouns", ""),
                data.get("location", ""),
                json.dumps(data.get("lookingFor", [])),
                data.get("bio", ""),
                json.dumps(data.get("interests", [])),
            ),
        )
        conn.commit()
        return jsonify({"success": True, "user_id": user_id}), 201
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400
    finally:
        conn.close()


@app.route("/api/quiz", methods=["POST"])
def submit_quiz():
    """Save onboarding quiz answers for a user."""
    data = request.get_json(force=True)
    user_id = data.get("user_id")
    answers = data.get("answers", {})   # keys are question IDs (strings "1"–"5")

    if not user_id:
        return jsonify({"success": False, "error": "user_id required"}), 400

    conn = get_db()
    try:
        conn.execute(
            """INSERT INTO quiz_answers (user_id, vibe, group_size, energy, social_goal, availability)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (
                user_id,
                answers.get("1"),   # social vibe
                answers.get("2"),   # group size
                answers.get("3"),   # energy level
                answers.get("4"),   # social goal
                answers.get("5"),   # availability
            ),
        )
        conn.commit()
        return jsonify({"success": True}), 201
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400
    finally:
        conn.close()


@app.route("/api/match", methods=["GET"])
def get_match():
    """
    Return a matched circle for the given user.
    If a circle already exists for this user, return it.
    Otherwise, generate one from seed users and persist it.
    """
    user_id = request.args.get("user_id")

    conn = get_db()
    try:
        # Return existing circle if already matched
        if user_id:
            row = conn.execute(
                "SELECT * FROM circles WHERE user_id = ? ORDER BY created_at DESC LIMIT 1",
                (user_id,),
            ).fetchone()
            if row:
                member_ids = json.loads(row["members"])
                members = []
                for mid in member_ids:
                    u = conn.execute("SELECT * FROM users WHERE id = ?", (mid,)).fetchone()
                    if u:
                        members.append({
                            "id": u["id"],
                            "name": u["name"],
                            "age": u["age"],
                            "interests": json.loads(u["interests"]),
                            "bio": u["bio"],
                        })
                return jsonify({
                    "circle_name": row["name"],
                    "shared_activity": row["shared_activity"],
                    "members": members,
                    "match_reasons": _get_match_reasons(members),
                })

        # Determine circle name/activity from quiz vibe preference
        vibe = None
        if user_id:
            quiz = conn.execute(
                "SELECT * FROM quiz_answers WHERE user_id = ? ORDER BY created_at DESC LIMIT 1",
                (user_id,),
            ).fetchone()
            if quiz:
                vibe = quiz["vibe"]

        circle_name, shared_activity = _pick_circle_name(vibe)

        # Pick 4 random seed users
        seed_rows = conn.execute(
            "SELECT * FROM users WHERE is_seed = 1 ORDER BY RANDOM() LIMIT 4"
        ).fetchall()
        members = [
            {
                "id": u["id"],
                "name": u["name"],
                "age": u["age"],
                "interests": json.loads(u["interests"]),
                "bio": u["bio"],
            }
            for u in seed_rows
        ]

        # Persist the circle
        if user_id:
            member_ids = [m["id"] for m in members]
            conn.execute(
                """INSERT INTO circles (name, user_id, members, shared_activity)
                   VALUES (?, ?, ?, ?)""",
                (circle_name, user_id, json.dumps(member_ids), shared_activity),
            )
            conn.commit()

        return jsonify({
            "circle_name": circle_name,
            "shared_activity": shared_activity,
            "members": members,
            "match_reasons": _get_match_reasons(members),
        })
    finally:
        conn.close()


@app.route("/api/profile/<user_id>", methods=["GET"])
def get_profile(user_id):
    """Return the full profile for a user including their availability from the quiz."""
    conn = get_db()
    try:
        user = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        if not user:
            return jsonify({"error": "User not found"}), 404

        quiz = conn.execute(
            "SELECT * FROM quiz_answers WHERE user_id = ? ORDER BY created_at DESC LIMIT 1",
            (user_id,),
        ).fetchone()

        return jsonify({
            "id": user["id"],
            "name": user["name"],
            "age": user["age"],
            "pronouns": user["pronouns"],
            "location": user["location"],
            "lookingFor": json.loads(user["looking_for"] or "[]"),
            "bio": user["bio"],
            "interests": json.loads(user["interests"] or "[]"),
            "availability": quiz["availability"] if quiz else None,
            "vibe": quiz["vibe"] if quiz else None,
        })
    finally:
        conn.close()


@app.route("/api/survey", methods=["POST"])
def submit_survey():
    """Save post-event survey answers."""
    data = request.get_json(force=True)

    conn = get_db()
    try:
        conn.execute(
            """INSERT INTO surveys (user_id, fatigue, satisfaction, comfort, authenticity, feedback)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (
                data.get("user_id"),
                data.get("fatigue"),
                data.get("satisfaction"),
                data.get("comfort"),
                data.get("authenticity"),
                data.get("feedback", ""),
            ),
        )
        conn.commit()
        return jsonify({"success": True}), 201
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    init_db()
    print("MatchCircle API running on http://localhost:5000")
    app.run(debug=True, port=5000)
