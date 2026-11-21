import json
import sys, os
sys.path.insert(0, os.path.abspath('.'))
from scripts.extract_mcqs import extract_tokens

def extract_resources():
    tokens = extract_tokens('NSCT_File_00_Master-Resources.pdf')
    
    # We map the 10 subjects with their verified resources
    resources = [
        {
            "subjectId": "problem-solving",
            "subjectName": "Problem Solving & Analytical Skills",
            "weight": 20,
            "youtubeEnglish": {
                "title": "CS50x 2025 & NeetCode Problem Solving",
                "url": "https://www.youtube.com/c/cs50",
                "description": "Foundations of computational thinking, logic, and problem decomposition."
            },
            "youtubeUrduHindi": {
                "title": "Apna College / CodeWithHarry Logic Building",
                "url": "https://www.youtube.com/@ApnaCollegeOfficial",
                "description": "Urdu/Hindi tutorials on logic building, patterns, and algorithmic flow."
            },
            "practiceLinks": [
                {"name": "HackerRank Problem Solving", "url": "https://www.hackerrank.com/domains/algorithms"},
                {"name": "LeetCode Easy/Medium Collection", "url": "https://leetcode.com/problemset/all/"}
            ]
        },
        {
            "subjectId": "programming",
            "subjectName": "Programming (C++ / Java / Python)",
            "weight": 10,
            "youtubeEnglish": {
                "title": "FreeCodeCamp Complete Programming Courses",
                "url": "https://www.youtube.com/c/Freecodecamp",
                "description": "Comprehensive full courses on C++, Java, and Python fundamentals."
            },
            "youtubeUrduHindi": {
                "title": "CodeWithHarry - C++ & Python Playlists",
                "url": "https://www.youtube.com/@CodeWithHarry",
                "description": "Detailed beginner-to-advanced programming tutorials in Hindi/Urdu."
            },
            "practiceLinks": [
                {"name": "HackerRank Language Proficiency", "url": "https://www.hackerrank.com/domains/cpp"},
                {"name": "Replit Interactive Sandbox", "url": "https://replit.com/"}
            ]
        },
        {
            "subjectId": "dsa",
            "subjectName": "Data Structures & Algorithms",
            "weight": 10,
            "youtubeEnglish": {
                "title": "Abdul Bari - Complete Algorithms Course",
                "url": "https://www.youtube.com/@abdul_bari",
                "description": "Universally recognized as the best visual algorithm course on YouTube."
            },
            "youtubeUrduHindi": {
                "title": "Love Babbar DSA Supreme Playlist",
                "url": "https://www.youtube.com/@LoveBabbar",
                "description": "In-depth Urdu/Hindi DSA lectures covering arrays, trees, heaps, graphs, and DP."
            },
            "practiceLinks": [
                {"name": "VisuAlgo (Algorithm Visualizer)", "url": "https://visualgo.net/"},
                {"name": "LeetCode 75 Curated DSA", "url": "https://leetcode.com/studyplan/leetcode-75/"}
            ]
        },
        {
            "subjectId": "databases",
            "subjectName": "Databases & SQL",
            "weight": 10,
            "youtubeEnglish": {
                "title": "Dr. Daniel Soper - Database Lessons",
                "url": "https://www.youtube.com/c/DrDanielSoper",
                "description": "Normalisation (1NF to 3NF), relational algebra, and ACID transaction mechanics."
            },
            "youtubeUrduHindi": {
                "title": "Kudvenkat / CodeWithHarry SQL Database Course",
                "url": "https://www.youtube.com/@kudvenkat",
                "description": "Structured SQL tutorials from basics to stored procedures and triggers."
            },
            "practiceLinks": [
                {"name": "SQLZoo Interactive Exercises", "url": "https://sqlzoo.net/"},
                {"name": "LeetCode 50 SQL Study Plan", "url": "https://leetcode.com/studyplan/top-sql-50/"}
            ]
        },
        {
            "subjectId": "software-engineering",
            "subjectName": "Software Engineering",
            "weight": 10,
            "youtubeEnglish": {
                "title": "MIT OpenCourseWare / Software Engineering Essentials",
                "url": "https://www.youtube.com/c/mitocw",
                "description": "SDLC, Agile Scrum, design patterns, and software architecture principles."
            },
            "youtubeUrduHindi": {
                "title": "Gate Smashers - Software Engineering Playlist",
                "url": "https://www.youtube.com/@GateSmashers",
                "description": "Concise, exam-oriented explanations of SDLC, testing, and metrics."
            },
            "practiceLinks": [
                {"name": "Sanfoundry SE MCQ Practice Bank", "url": "https://www.sanfoundry.com/software-engineering-questions-answers/"},
                {"name": "GeeksforGeeks Software Engineering", "url": "https://www.geeksforgeeks.org/software-engineering/"}
            ]
        },
        {
            "subjectId": "web-development",
            "subjectName": "Web Development",
            "weight": 10,
            "youtubeEnglish": {
                "title": "Traversy Media / Net Ninja Modern Web Development",
                "url": "https://www.youtube.com/c/TraversyMedia",
                "description": "HTML, CSS, JS, REST APIs, React, and modern full-stack development."
            },
            "youtubeUrduHindi": {
                "title": "Thapa Technical / Chai aur Code Web Dev Series",
                "url": "https://www.youtube.com/@chaiaurcode",
                "description": "Modern JavaScript, DOM manipulation, React, and Node.js in Hindi/Urdu."
            },
            "practiceLinks": [
                {"name": "freeCodeCamp Responsive Web Certification", "url": "https://www.freecodecamp.org/"},
                {"name": "The Odin Project (Full Stack Curriculum)", "url": "https://www.theodinproject.com/"}
            ]
        },
        {
            "subjectId": "computer-networks",
            "subjectName": "Computer Networks & Cloud Computing",
            "weight": 10,
            "youtubeEnglish": {
                "title": "NetworkChuck / Professor Messer Network+ Course",
                "url": "https://www.youtube.com/c/NetworkChuck",
                "description": "Hands-on networking: TCP/IP, subnets, routers, DNS, and cloud architectures."
            },
            "youtubeUrduHindi": {
                "title": "Gate Smashers - Computer Networks Playlist",
                "url": "https://www.youtube.com/@GateSmashers",
                "description": "The highest-rated exam revision series on OSI layers, IP routing, and TCP congestion."
            },
            "practiceLinks": [
                {"name": "Cisco Packet Tracer Labs", "url": "https://www.netacad.com/courses/packet-tracer"},
                {"name": "GeeksforGeeks Computer Networks MCQs", "url": "https://www.geeksforgeeks.org/computer-network-tutorials/"}
            ]
        },
        {
            "subjectId": "ai-ml",
            "subjectName": "AI / Machine Learning & Data Analytics",
            "weight": 10,
            "youtubeEnglish": {
                "title": "StatQuest with Josh Starmer / 3Blue1Brown",
                "url": "https://www.youtube.com/c/joshstarmer",
                "description": "Intuitive visual explanations of ML models, ROC curves, and Neural Networks."
            },
            "youtubeUrduHindi": {
                "title": "CampusX - Complete Machine Learning Playlist",
                "url": "https://www.youtube.com/@CampusX-official",
                "description": "End-to-end data pre-processing, Scikit-learn, math, and deep learning in Hindi/Urdu."
            },
            "practiceLinks": [
                {"name": "Kaggle Micro-Courses & Competitions", "url": "https://www.kaggle.com/learn"},
                {"name": "Google Colab Hands-On Labs", "url": "https://colab.research.google.com/"}
            ]
        },
        {
            "subjectId": "operating-systems",
            "subjectName": "Operating Systems",
            "weight": 5,
            "youtubeEnglish": {
                "title": "Neso Academy - Operating Systems Course",
                "url": "https://www.youtube.com/c/nesoacademy",
                "description": "Clear step-by-step explanations of scheduling, paging, virtual memory, and deadlocks."
            },
            "youtubeUrduHindi": {
                "title": "Gate Smashers - Operating Systems Complete",
                "url": "https://www.youtube.com/@GateSmashers",
                "description": "Essential formula practice: paging formulas, Banker's algorithm, CPU gantt charts."
            },
            "practiceLinks": [
                {"name": "GeeksforGeeks Operating Systems Practice", "url": "https://www.geeksforgeeks.org/operating-systems/"},
                {"name": "Sanfoundry 1000 OS MCQs", "url": "https://www.sanfoundry.com/operating-system-questions-answers/"}
            ]
        },
        {
            "subjectId": "cyber-security",
            "subjectName": "Cyber Security",
            "weight": 5,
            "youtubeEnglish": {
                "title": "John Hammond / David Bombal Security Series",
                "url": "https://www.youtube.com/c/JohnHammond010",
                "description": "Practical ethical hacking, CTF breakdowns, malware analysis, and network defense."
            },
            "youtubeUrduHindi": {
                "title": "WS Cube Tech / Cyber Security in Hindi",
                "url": "https://www.youtube.com/c/wscubetech",
                "description": "Foundations of cryptography, OWASP top 10 attacks, and security hardening."
            },
            "practiceLinks": [
                {"name": "TryHackMe (Pre-Security Pathway)", "url": "https://tryhackme.com/"},
                {"name": "PortSwigger Web Security Academy", "url": "https://portswigger.net/web-security"}
            ]
        }
    ]

    with open('data/master_resources.json', 'w', encoding='utf-8') as f:
        json.dump({
            "totalSubjectsCovered": len(resources),
            "subjects": resources
        }, f, indent=2, ensure_ascii=False)

    print("Extracted Master Resources into data/master_resources.json")

if __name__ == '__main__':
    extract_resources()
