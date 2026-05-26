const GAME_MAP = {
  width: 1760,
  height: 894,
  assets: {
    flag: "assets/Flag.png",
    portalBack: "assets/portal_back.png",
    standby: "assets/StandBy.png",
    fall: ["assets/falling_1.png", "assets/falling_2.png"],
    walkRight: ["assets/right_1.png", "assets/right_2.png"],
    walkLeft: ["assets/left_1.png", "assets/left_2.png"],
    levelZeroBackground: "assets/Level_0.png",
    levelOneBackground: "assets/Level1.png",
    levelTwoBackground: "assets/Level2.png",
    levelThreeBackground: "assets/Level3.png",
    levelFourBackground: "assets/Level4.png",
    levelFiveBackground: "assets/Level5.png",
    levelSixBackground: "assets/Level6.png",
    levelSixMuseumBackground: "assets/museum-level.png",
    levelSixVenuesBackground: "assets/library_level.png",
    levelEightBackground: "assets/Level7.png",
    levelGlobalBackground: "assets/Level_8.png",
    museumPortal: "assets/portal-museum.png",
    venuesGuide: "assets/Venues.png",
    ancientBook: "assets/ancient_book.png",
    playerVideo: "assets/player_video.png"
  },
  levelZero: {
    width: 1759,
    height: 894,
    start: { x: 124, y: 448 },
    flag: { x: 879, y: 447 },
    exit: { x: 1622, y: 392 }
  },
  levelOne: {
    width: 1759,
    height: 894,
    start: { x: 48, y: 318 },
    home: { x: 1683, y: 790 },
    flags: [
      {
        id: "ml",
        order: 1,
        x: 323,
        y: 317,
        title: "Machine Learning",
        topic: "The Pattern Forest",
        media: { kind: "image", src: "assets/flag1.png", alt: "Plant disease detector example" },
        summary:
          "Machine Learning is a part of AI where a computer learns from examples instead of receiving every rule manually.",
        simple:
          "If you show a robot many examples of healthy and sick plants, it starts learning the pattern by itself and can classify a new plant later.",
        project: "Plant Disease Detector",
        searchTerms: [
          "plant disease detection machine learning",
          "AI plant leaf disease detection",
          "healthy and diseased leaf dataset"
        ],
        code: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

X = [
    [5.1, 2.3, 0.8],
    [6.2, 3.1, 1.5],
    [4.9, 2.0, 0.7],
    [7.0, 3.5, 2.0]
]

y = [0, 1, 0, 1]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)

model = RandomForestClassifier()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)

print("Accuracy:", accuracy)`,
        steps: [
          "Collect images or data.",
          "Split the data into training and testing sets.",
          "Train a machine learning model.",
          "Test the model.",
          "Use the model to make predictions."
        ],
        story:
          "The player enters The Pattern Forest. A small robot says: I learn from examples. Show me enough data, and I will discover the hidden pattern!"
      },
      {
        id: "deep-learning",
        order: 2,
        x: 598,
        y: 104,
        title: "Deep Learning",
        topic: "The Neural Mountains",
        media: { kind: "image", src: "assets/flag2.png", alt: "Face mask detection example" },
        summary:
          "Deep Learning is a more advanced type of Machine Learning that uses neural networks with many layers.",
        simple:
          "Like a tower with many floors, each layer sees more detail: lines, shapes, objects, then the final answer.",
        project: "Face Mask Detection",
        searchTerms: [
          "face mask detection AI project",
          "deep learning mask detection",
          "CNN face mask detection"
        ],
        code: `from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Flatten
from tensorflow.keras.preprocessing.image import ImageDataGenerator

train_data = ImageDataGenerator(rescale=1./255).flow_from_directory(
    "dataset/train",
    target_size=(64, 64),
    batch_size=32,
    class_mode="binary"
)

model = Sequential([
    Flatten(input_shape=(64, 64, 3)),
    Dense(128, activation="relu"),
    Dense(1, activation="sigmoid")
])

model.compile(
    optimizer="adam",
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

model.fit(train_data, epochs=5)`,
        steps: [
          "Load images.",
          "Resize images.",
          "Create a neural network.",
          "Train it.",
          "Predict the class of a new image."
        ],
        story:
          "The player climbs The Neural Mountains. At each level, the AI understands more details until it can recognize the full image."
      },
      {
        id: "nlp",
        order: 3,
        x: 1050,
        y: 104,
        title: "Natural Language Processing",
        topic: "The Language Village",
        media: {
          kind: "youtube-link",
          url: "https://www.youtube.com/watch?v=CMrHM8a3hqw",
          videoId: "CMrHM8a3hqw",
          label: "Open NLP video on YouTube"
        },
        summary:
          "Natural Language Processing helps computers understand human language so they can read, summarize, translate, and answer questions.",
        simple:
          "Words alone are not enough. NLP tries to understand the meaning behind the sentence.",
        project: "Sentiment Analyzer",
        searchTerms: [
          "sentiment analysis AI project",
          "natural language processing chatbot",
          "NLP text classification"
        ],
        code: `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

texts = [
    "I love this app",
    "This product is amazing",
    "I hate this service",
    "This is very bad"
]

labels = ["positive", "positive", "negative", "negative"]

vectorizer = CountVectorizer()
X = vectorizer.fit_transform(texts)

model = MultinomialNB()
model.fit(X, labels)

new_text = ["I really like this product"]
new_X = vectorizer.transform(new_text)
prediction = model.predict(new_X)

print(prediction)`,
        steps: [
          "Collect text data.",
          "Clean the text.",
          "Convert words into numbers.",
          "Train a model.",
          "Predict the sentiment."
        ],
        story:
          "The player enters The Language Village. Every sign is written in a different language, and the AI translator helps the player understand the message."
      },
      {
        id: "vision",
        order: 4,
        x: 1417,
        y: 157,
        title: "Computer Vision",
        topic: "The Vision Lake",
        media: { kind: "image", src: "assets/flag4.png", alt: "Traffic sign detection example" },
        summary:
          "Computer Vision helps computers understand images and video so they can detect objects, faces, signs, and motion.",
        simple:
          "A computer sees many pixels. Computer Vision helps it understand what those pixels mean.",
        project: "Traffic Sign Recognition",
        searchTerms: [
          "traffic sign recognition AI project",
          "computer vision object detection",
          "AI detects road signs"
        ],
        code: `import cv2

image = cv2.imread("road_sign.jpg")
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 100, 200)

cv2.imshow("Original Image", image)
cv2.imshow("Detected Edges", edges)

cv2.waitKey(0)
cv2.destroyAllWindows()`,
        steps: [
          "Load an image.",
          "Process the image.",
          "Detect objects or shapes.",
          "Classify what appears in the image."
        ],
        story:
          "The player reaches The Vision Lake. The lake shows hidden images, and the AI must recognize what appears in the reflection."
      },
      {
        id: "robotics",
        order: 5,
        x: 1363,
        y: 511,
        title: "Robotics",
        topic: "The Robot Workshop",
        media: {
          kind: "youtube-link",
          url: "https://www.youtube.com/shorts/-Hi9nn6rldM",
          videoId: "-Hi9nn6rldM",
          label: "Open Robotics video on YouTube"
        },
        summary:
          "Robotics uses AI in physical machines that can move, sense, and act in the real world.",
        simple:
          "AI is the robot brain, sensors are the eyes and ears, and motors are the hands and legs.",
        project: "Robot Vacuum Cleaner",
        searchTerms: [
          "AI robot vacuum mapping",
          "robot vacuum obstacle detection",
          "AI robotics project"
        ],
        code: `distance = 15

if distance < 20:
    print("Obstacle detected")
    print("Turn left")
else:
    print("Path is clear")
    print("Move forward")

def robot_decision(distance):
    if distance < 20:
        return "Turn left"
    return "Move forward"

sensor_distance = 12
action = robot_decision(sensor_distance)
print("Robot action:", action)`,
        steps: [
          "Read sensor data.",
          "Check if there is an obstacle.",
          "Choose an action.",
          "Move the robot."
        ],
        story:
          "The player enters The Robot Workshop. Robots are learning how to walk, avoid walls, and help humans."
      },
      {
        id: "knowledge",
        order: 6,
        x: 935,
        y: 503,
        title: "Knowledge Representation",
        topic: "The Library of Logic",
        summary:
          "Knowledge Representation organizes facts, rules, and relationships so AI can reason with them.",
        simple:
          "It is like giving the AI a smart library, not just storage but connected understanding.",
        project: "Medical Expert System",
        searchTerms: [
          "medical expert system AI",
          "knowledge representation AI ontology",
          "AI rule based system"
        ],
        code: `symptoms = ["fever", "cough", "tiredness"]

if "fever" in symptoms and "cough" in symptoms:
    print("Possible flu")
else:
    print("More information needed")

knowledge_base = {
    "dog": "animal",
    "cat": "animal",
    "animal": "living being"
}

def find_category(item):
    return knowledge_base.get(item, "Unknown")

print(find_category("dog"))`,
        steps: [
          "Store facts.",
          "Connect ideas with rules.",
          "Infer new meaning from known relations.",
          "Use logic to answer questions."
        ],
        story:
          "The player enters The Library of Logic. Every book contains facts and rules, and doors open only when the logic fits."
      },
      {
        id: "search-optimization",
        order: 7,
        x: 623,
        y: 692,
        title: "Search and Optimization",
        topic: "The Maze of Best Solutions",
        media: { kind: "image", src: "assets/flag7.png", alt: "Pathfinding maze example" },
        summary:
          "Search and Optimization helps AI find the best solution from many possible options.",
        simple:
          "In a giant maze, AI explores many roads and tries to find the smartest route.",
        project: "GPS Route Finder",
        searchTerms: [
          "AI pathfinding visualization",
          "shortest path algorithm map",
          "A star algorithm pathfinding"
        ],
        code: `routes = {
    "Route A": 25,
    "Route B": 18,
    "Route C": 30
}

best_route = min(routes, key=routes.get)

print("Best route:", best_route)
print("Distance:", routes[best_route], "km")

paths = [10, 5, 8, 12]
best_path = min(paths)
print("The shortest path has length:", best_path)`,
        steps: [
          "Generate many candidate paths.",
          "Measure cost or score.",
          "Compare options.",
          "Choose the best route."
        ],
        story:
          "The player enters The Maze of Best Solutions. There are many roads, but the AI guide helps find the smartest path."
      },
      {
        id: "reinforcement",
        order: 8,
        x: 1085,
        y: 790,
        title: "Reinforcement Learning",
        topic: "The Reward Arena",
        media: {
          kind: "youtube-link",
          url: "https://www.youtube.com/watch?v=ta99S6Fh53c",
          videoId: "ta99S6Fh53c",
          label: "Open Reinforcement Learning video on YouTube"
        },
        summary:
          "Reinforcement Learning teaches an agent by trial and error using rewards and penalties.",
        simple:
          "Like training a game character, good moves earn points and bad moves lose points.",
        project: "AI Learns to Play a Game",
        searchTerms: [
          "reinforcement learning game AI",
          "AI learns to play game",
          "reinforcement learning agent environment reward"
        ],
        code: `score = 0
action = "move_forward"

if action == "move_forward":
    score += 10
else:
    score -= 5

print("Score:", score)

actions = ["left", "right", "forward"]

for action in actions:
    if action == "forward":
        reward = 10
    else:
        reward = -1

    print("Action:", action, "Reward:", reward)`,
        steps: [
          "Try an action.",
          "Receive a reward or penalty.",
          "Update behavior.",
          "Repeat until performance improves."
        ],
        story:
          "The player enters The Reward Arena. Every action gives points or penalties, and the AI learns which moves are best."
      },
    ]
  },
  levelTwo: {
    width: 1759,
    height: 894,
    start: { x: 36, y: 522 },
    flags: [
      {
        id: "logic-reasoning",
        order: 1,
        x: 283,
        y: 520,
        title: "Logic and Reasoning",
        topic: "The Rule Gate",
        summary:
          "Logic and reasoning give AI the ability to move from facts to conclusions. This part of theory asks how a system can represent statements, test whether they are true, combine them with rules, and derive a valid next step instead of guessing.",
        simple:
          "If the AI knows that all robots need energy and that this machine is a robot, then it can reason that this machine also needs energy. That chain from known facts to a new conclusion is the heart of logical AI.",
        project: "Rule-Based Medical Assistant",
        searchTerms: [
          "propositional logic AI reasoning",
          "first order logic inference",
          "expert system rules examples"
        ],
        code: `facts = {
    "robot": True,
    "needs_energy_if_robot": True
}

if facts["robot"] and facts["needs_energy_if_robot"]:
    conclusion = "This robot needs energy"
else:
    conclusion = "Not enough information"

print(conclusion)`,
        steps: [
          "Represent knowledge as facts, symbols, or rules.",
          "Choose a reasoning method such as deduction, induction, or abduction.",
          "Apply inference rules to combine known information.",
          "Check whether the conclusion is valid and consistent.",
          "Use the conclusion to answer a question or choose a next action."
        ],
        bullets: [
          "Propositional logic works with true or false statements such as A and B or not C.",
          "First-order logic adds objects, properties, and relations, which makes reasoning much richer.",
          "Deductive reasoning guarantees the conclusion if the premises are correct.",
          "Inductive reasoning generalizes from examples, while abductive reasoning looks for the most plausible explanation.",
          "Modern AI still uses symbolic reasoning in planning, knowledge systems, theorem proving, and explainable decision flows."
        ],
        story:
          "The player reaches The Rule Gate, where doors open only when every fact is connected by valid reasoning."
      },
      {
        id: "probability-statistics",
        order: 2,
        x: 788,
        y: 823,
        title: "Probability and Statistics",
        topic: "The Uncertainty River",
        summary:
          "Probability and statistics help AI make decisions when the world is uncertain. Real data is noisy, incomplete, and sometimes contradictory, so AI needs mathematical tools for measuring confidence, estimating patterns, and updating beliefs.",
        simple:
          "Instead of saying I know this with absolute certainty, the AI often says this is likely, this is unlikely, and this is my confidence based on the evidence I have seen.",
        project: "Spam Message Probability Filter",
        searchTerms: [
          "bayes theorem machine learning intuition",
          "statistics for AI models",
          "uncertainty estimation in artificial intelligence"
        ],
        code: `spam_probability = 0.40
contains_offer = True
contains_urgent = True

if contains_offer:
    spam_probability += 0.20

if contains_urgent:
    spam_probability += 0.15

print("Estimated spam probability:", min(spam_probability, 1.0))`,
        steps: [
          "Collect observations from the environment or dataset.",
          "Summarize the data with measures such as mean, variance, and distribution.",
          "Model uncertainty with probabilities instead of hard certainty.",
          "Update the belief when new evidence arrives.",
          "Use confidence or likelihood to support prediction and choice."
        ],
        bullets: [
          "Probability models uncertain events, while statistics helps estimate patterns from samples of data.",
          "Bayes' rule is central because it updates beliefs after new evidence appears.",
          "Expectation, variance, covariance, and distributions help AI measure how stable or risky a prediction is.",
          "Hypothesis testing and confidence intervals help decide whether a signal is real or just random noise.",
          "Many machine learning methods, from Naive Bayes to probabilistic graphical models, rely directly on these foundations."
        ],
        story:
          "The player crosses The Uncertainty River, where fog hides the path and only confidence scores reveal the safest direction."
      },
      {
        id: "algorithms-complexity",
        order: 3,
        x: 1548,
        y: 710,
        title: "Algorithms and Complexity",
        topic: "The Clockwork Path",
        summary:
          "Algorithms and complexity theory explain how AI solves problems step by step and how expensive that process becomes. A model can be intelligent in principle, but if the computation is too slow or too large, it may be useless in practice.",
        simple:
          "An algorithm is a clear procedure for solving a task. Complexity tells us how the time and memory grow as the input becomes bigger.",
        project: "Fast Route Planner",
        searchTerms: [
          "time complexity AI algorithms",
          "big o notation pathfinding",
          "algorithm efficiency machine learning"
        ],
        code: `def find_smallest(numbers):
    smallest = numbers[0]
    for value in numbers:
        if value < smallest:
            smallest = value
    return smallest

values = [12, 5, 19, 3, 8]
print(find_smallest(values))`,
        steps: [
          "Define the problem clearly and choose input and output representations.",
          "Design a procedure that reaches the target answer.",
          "Measure running time and memory use as the input grows.",
          "Compare exact solutions, heuristics, and approximations.",
          "Pick the best tradeoff between quality and computational cost."
        ],
        bullets: [
          "Big O notation summarizes growth, for example O(n), O(n log n), or O(n squared).",
          "Complexity matters in search, planning, graph traversal, training loops, and inference speed.",
          "Some AI problems are so large that exact search is impossible, so heuristics become essential.",
          "Approximation algorithms trade perfect answers for speed, which is often the right choice in real products.",
          "Understanding complexity prevents building systems that look smart in a demo but fail at scale."
        ],
        story:
          "The player enters The Clockwork Path, where giant gears reward elegant algorithms and punish wasteful computation."
      },
      {
        id: "decision-theory",
        order: 4,
        x: 1232,
        y: 396,
        title: "Decision Theory",
        topic: "The Choice Tower",
        summary:
          "Decision theory studies how an intelligent agent should choose between actions when each option has outcomes, uncertainty, gains, and losses. It connects belief with action by asking not only what is true, but also what is best to do next.",
        simple:
          "If one choice has a higher chance of success but a bigger possible loss, the AI must compare reward and risk before acting.",
        project: "Autonomous Delivery Decision System",
        searchTerms: [
          "expected utility AI decision theory",
          "rational agent decision making",
          "risk reward autonomous systems"
        ],
        code: `choices = {
    "take_short_route": {"reward": 9, "risk_cost": 5},
    "take_safe_route": {"reward": 6, "risk_cost": 1}
}

for name, values in choices.items():
    utility = values["reward"] - values["risk_cost"]
    print(name, "utility =", utility)`,
        steps: [
          "List possible actions.",
          "Estimate possible outcomes for each action.",
          "Assign probabilities or confidence to uncertain outcomes.",
          "Measure utility, cost, risk, or reward.",
          "Choose the action with the best expected value under the current goal."
        ],
        bullets: [
          "Expected utility is a core idea: good decisions maximize value, not just probability of success.",
          "Decision theory becomes essential when different outcomes have different costs.",
          "Risk-sensitive systems may choose a safer action even if another action has a slightly higher average reward.",
          "Planning under uncertainty, robotics, recommendation systems, and reinforcement learning all rely on these concepts.",
          "It forms the bridge between prediction and intelligent action."
        ],
        story:
          "The player climbs The Choice Tower, where every staircase offers a different reward, cost, and danger."
      },
      {
        id: "learning-theory",
        order: 5,
        x: 799,
        y: 287,
        title: "Learning Theory",
        topic: "The Generalization Garden",
        summary:
          "Learning theory asks why a model trained on examples can perform well on new examples it has never seen before. It studies generalization, sample efficiency, capacity, overfitting, and the conditions under which learning is even possible.",
        simple:
          "A good model should not memorize the training set. It should understand enough structure to make good predictions on fresh data.",
        project: "Exam Score Predictor",
        searchTerms: [
          "generalization in machine learning",
          "bias variance tradeoff explanation",
          "VC dimension intuition"
        ],
        code: `training_error = 0.02
test_error = 0.19

if test_error - training_error > 0.10:
    print("Possible overfitting")
else:
    print("Generalization looks reasonable")`,
        steps: [
          "Choose a hypothesis space, meaning the family of models you allow.",
          "Train on a sample of data rather than the whole world.",
          "Measure error on both training data and unseen validation data.",
          "Control complexity so the model neither underfits nor overfits.",
          "Estimate whether the learned pattern will generalize."
        ],
        bullets: [
          "Bias-variance tradeoff explains why too-simple and too-complex models both fail in different ways.",
          "Generalization bounds try to estimate how training performance relates to future performance.",
          "Sample complexity asks how much data is needed before learning becomes reliable.",
          "Concepts such as VC dimension and regularization describe model capacity and control.",
          "This theory is the reason we care about validation sets, test sets, and careful evaluation."
        ],
        story:
          "The player enters The Generalization Garden, where perfect memory is not enough and only transferable understanding makes the plants bloom."
      },
      {
        id: "return-map",
        order: 6,
        x: 117,
        y: 90,
        artSrc: "assets/portal_back.png",
        title: "Return Map",
        topic: "Back to the World",
        summary:
          "This final flag sends the player directly back to the world map.",
        simple:
          "There is no lesson here. It is only the return point.",
        project: "World Map Return",
        searchTerms: ["return to map"],
        code: `return_to_world_map()`,
        steps: [
          "Reach the last flag.",
          "Trigger the return.",
          "Go back to the main map."
        ],
        story:
          "The last flag is only a portal back to the full map."
      }
    ]
  },
  levelThree: {
    width: 1759,
    height: 894,
    start: { x: 8, y: 289 },
    home: { x: 1726, y: 248 },
    flags: [
      {
        id: "datasets-benchmarks",
        order: 1,
        x: 183,
        y: 286,
        title: "Datasets and Benchmarks",
        topic: "The Evidence Field",
        summary:
          "Experiments in AI begin with datasets and benchmarks because a model cannot be tested meaningfully without a well-defined source of examples and a clear standard of comparison. A dataset gives the model the cases it must learn from or solve, while a benchmark gives researchers a common task, protocol, and scoring rule so different systems can be evaluated fairly.",
        simple:
          "If two teams say their AI is good, we need the same dataset and the same rules to compare them honestly. Otherwise one system may look better only because it had easier data or a different test.",
        project: "Image Classification Benchmark Study",
        searchTerms: [
          "AI datasets and benchmarks explanation",
          "benchmark evaluation machine learning",
          "dataset quality in artificial intelligence"
        ],
        code: `dataset = ["example_1", "example_2", "example_3"]
benchmark_name = "image-classification-benchmark"

print("Dataset size:", len(dataset))
print("Benchmark:", benchmark_name)`,
        steps: [
          "Define the task you want the AI to solve.",
          "Collect or choose a representative dataset.",
          "Document labels, sources, and limitations.",
          "Set benchmark rules so all models are tested the same way.",
          "Report results transparently so comparisons stay fair."
        ],
        bullets: [
          "A strong dataset should be relevant, diverse, balanced enough for the task, and clearly labeled.",
          "Benchmarks matter because they create a shared language for progress across many research teams.",
          "Bad benchmarks can mislead people if they are too small, too easy, biased, or no longer realistic.",
          "Dataset documentation is important because origin, annotation quality, and hidden bias affect every result.",
          "Without strong datasets and benchmarks, AI experiments become difficult to reproduce or trust."
        ],
        story:
          "The player enters The Evidence Field, where every experiment begins by choosing the right examples and the right test."
      },
      {
        id: "train-test-split",
        order: 2,
        x: 355,
        y: 413,
        title: "Train and Test Split",
        topic: "The Separation Bridge",
        summary:
          "A train and test split separates the data used for learning from the data used for final evaluation. This is one of the most important experimental rules in AI because a model must be judged on examples it did not already see during training. Otherwise the score may measure memory instead of real learning.",
        simple:
          "The training set is for practice. The test set is for the final exam. If the AI sees the exam answers in advance, the experiment is no longer honest.",
        project: "Student Performance Predictor",
        searchTerms: [
          "train test split explanation",
          "data leakage machine learning",
          "validation set vs test set"
        ],
        code: `data = list(range(10))
train = data[:8]
test = data[8:]

print("Train:", train)
print("Test:", test)`,
        steps: [
          "Shuffle or organize the dataset carefully.",
          "Split the examples into train, validation, and test groups when needed.",
          "Use training data to fit the model.",
          "Use validation data for tuning decisions.",
          "Use test data only for the final unbiased report."
        ],
        bullets: [
          "The exact split ratio depends on dataset size, but the idea of strict separation stays the same.",
          "Validation data is useful for model tuning because using the test set too early causes hidden overfitting.",
          "Data leakage happens when information from the test set reaches the training process and falsely improves results.",
          "Stratified splitting helps keep class proportions similar when classification labels are uneven.",
          "A careful split is one of the easiest ways to make an experiment more trustworthy."
        ],
        story:
          "The player crosses The Separation Bridge, where practice data and exam data must never be mixed."
      },
      {
        id: "simulations",
        order: 3,
        x: 636,
        y: 538,
        title: "Simulations",
        topic: "The Sandbox Grove",
        summary:
          "Simulations let AI researchers test ideas inside a controlled virtual world before using them in expensive, slow, or dangerous real situations. They are especially useful in robotics, autonomous driving, planning, logistics, and reinforcement learning because they allow thousands of trials without real-world risk.",
        simple:
          "Instead of training a robot on a real road or inside a real factory from the first day, we often build a digital world where it can practice safely and repeatedly.",
        project: "Self-Driving Car Simulation",
        searchTerms: [
          "AI simulation environment",
          "reinforcement learning simulation",
          "robotics simulator artificial intelligence"
        ],
        code: `environment = {
    "state": "start",
    "reward": 0
}

for step in range(3):
    environment["reward"] += 1
    print("step", step, "reward", environment["reward"])`,
        steps: [
          "Create a virtual environment with rules and states.",
          "Define actions the agent can take.",
          "Simulate outcomes, rewards, or failures.",
          "Run many experiments quickly and repeatedly.",
          "Transfer the lessons carefully to the real world."
        ],
        bullets: [
          "Simulations improve speed, safety, and repeatability.",
          "They help isolate variables so researchers can understand which changes improved the system.",
          "A simulation is still only a model of reality, so it may miss important details.",
          "The gap between simulated behavior and real-world behavior is called the sim-to-real problem.",
          "Good experiments use simulations wisely without pretending they replace every real test."
        ],
        story:
          "The player enters The Sandbox Grove, where systems train in a safe world before facing reality."
      },
      {
        id: "model-comparison",
        order: 4,
        x: 906,
        y: 316,
        title: "Model Comparison",
        topic: "The Rivalry Hill",
        summary:
          "Model comparison is the process of testing multiple approaches under the same conditions to understand which one performs better and why. This is essential because a result is only meaningful when it is compared with alternatives such as a baseline model, a simpler method, or a stronger existing system.",
        simple:
          "If a new model gets a score of 90 percent, that number means little by itself. We need to know whether the previous model got 60, 88, or 91 on the exact same task.",
        project: "Baseline vs Advanced Classifier Study",
        searchTerms: [
          "baseline model comparison AI",
          "ablation study machine learning",
          "compare models same dataset"
        ],
        code: `scores = {
    "baseline_model": 0.81,
    "tree_model": 0.86,
    "neural_model": 0.89
}

best_model = max(scores, key=scores.get)
print("Best model:", best_model, scores[best_model])`,
        steps: [
          "Choose models that solve the same task.",
          "Evaluate them on the same dataset and same split.",
          "Use the same metric definitions for all systems.",
          "Record strengths, weaknesses, cost, and stability.",
          "Explain not just which model wins, but under what conditions."
        ],
        bullets: [
          "Baselines are crucial because they show whether a new method really adds value.",
          "Ablation studies help identify which component of a model caused the improvement.",
          "Comparisons should include not only quality but also speed, memory, robustness, and simplicity.",
          "A slightly more accurate model is not always better if it is much slower or more fragile.",
          "Good comparison turns experiments into understanding, not just a scoreboard."
        ],
        story:
          "The player climbs The Rivalry Hill, where models compete under the same rules and only fair comparisons count."
      },
      {
        id: "metrics",
        order: 5,
        x: 1193,
        y: 451,
        title: "Accuracy, Precision, Recall, F1",
        topic: "The Scorekeeper's Camp",
        summary:
          "Evaluation metrics translate model behavior into numbers that humans can compare. Accuracy, precision, recall, and F1 score are especially important in classification because each one highlights a different aspect of success or failure. A serious experiment must choose metrics that match the real goal, not just the easiest number to report.",
        simple:
          "Accuracy asks how often the model is correct overall. Precision asks how often positive predictions are actually right. Recall asks how many real positives were successfully found. F1 balances precision and recall together.",
        project: "Disease Detection Metric Report",
        searchTerms: [
          "accuracy precision recall f1 explained",
          "classification metrics AI",
          "confusion matrix evaluation"
        ],
        code: `tp = 42
fp = 8
fn = 10
tn = 40

accuracy = (tp + tn) / (tp + tn + fp + fn)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)

print("accuracy:", round(accuracy, 3))
print("precision:", round(precision, 3))
print("recall:", round(recall, 3))
print("f1:", round(f1, 3))`,
        steps: [
          "Start with the confusion matrix: true positives, false positives, false negatives, and true negatives.",
          "Compute the metric formulas carefully.",
          "Match the metric to the real problem context.",
          "Compare several metrics instead of trusting only one.",
          "Explain tradeoffs clearly in the experiment report."
        ],
        bullets: [
          "High accuracy can still be misleading when classes are imbalanced.",
          "Precision matters when false alarms are expensive.",
          "Recall matters when missing a true case is dangerous.",
          "F1 score is useful when precision and recall both matter and need a balanced summary.",
          "Metrics should be chosen to reflect real-world consequences, not only mathematical convenience."
        ],
        story:
          "The player reaches The Scorekeeper's Camp, where every prediction is counted and every mistake changes the final result."
      },
      {
        id: "error-analysis",
        order: 6,
        x: 1458,
        y: 247,
        title: "Error Analysis",
        topic: "The Mirror of Mistakes",
        summary:
          "Error analysis is the stage where researchers stop looking only at averages and start studying specific failures. It answers the most practical experimental question: when the model is wrong, what exactly is going wrong? This is where many real improvements are discovered.",
        simple:
          "A model score tells you how good the system seems. Error analysis tells you why it still fails and what must be fixed next.",
        project: "Failure Pattern Review",
        searchTerms: [
          "error analysis machine learning",
          "AI failure case review",
          "debugging model predictions"
        ],
        code: `mistakes = [
    {"case": "image_12", "reason": "low lighting"},
    {"case": "image_27", "reason": "blur"},
    {"case": "image_33", "reason": "wrong label"}
]

for item in mistakes:
    print(item["case"], "->", item["reason"])`,
        steps: [
          "Collect examples where the model failed.",
          "Group errors into meaningful categories.",
          "Look for repeated patterns such as bad labels, rare cases, blur, noise, or ambiguity.",
          "Decide whether the fix should be data, model, metric, or process related.",
          "Run the experiment again after changes and compare the new failures."
        ],
        bullets: [
          "Error analysis often reveals whether the true problem is weak data, weak features, weak modeling, or a weak evaluation setup.",
          "Qualitative review is powerful because it turns abstract numbers into concrete failure modes.",
          "Some errors come from bias, rare edge cases, confusing labels, or hidden distribution shifts.",
          "The best experiments are iterative: evaluate, inspect failures, improve, and test again.",
          "Without error analysis, teams may optimize the wrong thing and never solve the real issue."
        ],
        story:
          "The player stands before The Mirror of Mistakes, where the experiment becomes useful only after every failure is understood."
      }
    ]
  },
  levelFour: {
    width: 1759,
    height: 894,
    start: { x: 10, y: 528 },
    home: { x: 1686, y: 155 },
    flags: [
      {
        id: "chatbots-assistants",
        order: 1,
        x: 84,
        y: 525,
        title: "Chatbots and Assistants",
        topic: "The Conversation Camp",
        summary:
          "Chatbots and assistants are one of the clearest examples of AI design because they sit directly between a model and a human user. Designing them is not only about generating text. It is about shaping conversation flow, choosing when the system should answer, ask, clarify, refuse, hand off, or use tools. A well-designed assistant helps the user move forward with low confusion, high trust, and clear expectations.",
        simple:
          "A chatbot should not feel like random text generation. It should feel like a helpful guide that understands the goal, explains what it can do, and keeps the conversation easy to follow.",
        project: "Customer Support Assistant",
        searchTerms: [
          "chatbot UX design",
          "AI assistant conversation design",
          "support assistant interaction flow"
        ],
        code: `user_intent = "refund request"

if user_intent == "refund request":
    next_step = "ask for order number"
else:
    next_step = "clarify the request"

print(next_step)`,
        steps: [
          "Identify the main user goals and the kinds of conversations that matter most.",
          "Design prompts, guardrails, and fallback paths for unclear or risky requests.",
          "Decide when the assistant answers directly and when it should ask a follow-up question.",
          "Plan how the assistant uses memory, tools, retrieval, or handoff to humans.",
          "Test the experience for clarity, tone, latency, and failure recovery."
        ],
        bullets: [
          "Good assistant design includes scope management, so the user understands what the system can and cannot do.",
          "Clarifying questions should reduce ambiguity without making the conversation feel slow or robotic.",
          "Error handling matters: when the assistant fails, it should fail gracefully and keep the user oriented.",
          "Tool use must be visible enough that users understand why the system is asking for data or taking action.",
          "The best chatbot experiences reduce effort, increase trust, and make next steps obvious."
        ],
        story:
          "The player enters The Conversation Camp, where every response must be useful, understandable, and well-timed."
      },
      {
        id: "recommendation-systems",
        order: 2,
        x: 287,
        y: 294,
        title: "Recommendation Systems",
        topic: "The Relevance Garden",
        summary:
          "Recommendation systems are AI products that decide what to show, in what order, and for whom. Their design is not only about prediction accuracy. It is also about relevance, diversity, fairness, exploration, user control, and long-term satisfaction. A recommendation engine shapes attention, so its design has a direct effect on what users discover and how they experience the platform.",
        simple:
          "A recommender should not just say this item is similar. It should help the right user see the right option at the right moment for the right reason.",
        project: "Movie Recommendation Interface",
        searchTerms: [
          "recommendation system UX",
          "ranking design AI products",
          "personalization system user experience"
        ],
        code: `scores = {
    "movie_a": 0.92,
    "movie_b": 0.88,
    "movie_c": 0.75
}

ordered_items = sorted(scores, key=scores.get, reverse=True)
print(ordered_items)`,
        steps: [
          "Define what success means: click, watch time, purchase, learning, trust, or satisfaction.",
          "Choose ranking features and decide how much personalization is appropriate.",
          "Balance relevance with diversity so the system does not become repetitive or narrow.",
          "Expose explanations or controls when the user benefits from understanding the recommendation.",
          "Evaluate short-term engagement and long-term user value together."
        ],
        bullets: [
          "A highly accurate but repetitive recommendation feed can still feel poor to the user.",
          "Designers often need to balance personalization with exploration so users still discover new things.",
          "Explanations such as because you watched or similar users liked can improve trust when used carefully.",
          "Recommendation systems should consider feedback loops because what they show influences future behavior and data.",
          "Good design treats ranking as a product decision, not only a modeling problem."
        ],
        story:
          "The player walks through The Relevance Garden, where every path changes based on what seems most useful next."
      },
      {
        id: "medical-ai-tools",
        order: 3,
        x: 505,
        y: 455,
        title: "Medical AI Tools",
        topic: "The Care Pavilion",
        summary:
          "Medical AI tools require especially careful design because they operate in high-stakes environments where mistakes can affect health, time, and trust. Designing these systems means thinking beyond prediction quality. The system must support clinicians, present uncertainty honestly, fit workflow constraints, protect patient privacy, and avoid encouraging overconfidence.",
        simple:
          "In medicine, an AI tool should help professionals make better decisions, not pressure them into trusting a score without context.",
        project: "Radiology Triage Assistant",
        searchTerms: [
          "medical AI interface design",
          "clinical decision support AI UX",
          "healthcare AI workflow design"
        ],
        code: `risk_score = 0.83

if risk_score > 0.80:
    suggestion = "urgent review by clinician"
else:
    suggestion = "standard review queue"

print(suggestion)`,
        steps: [
          "Define the exact clinical use case and the human decision being supported.",
          "Show outputs with confidence, evidence, and limits instead of only a raw answer.",
          "Design for workflow fit so the tool helps under real time pressure.",
          "Protect patient data and make access, logging, and review auditable.",
          "Validate the system with clinicians and measure whether it truly improves care."
        ],
        bullets: [
          "The design should reduce cognitive burden, not add another noisy screen to a clinician's workload.",
          "Confidence and uncertainty displays matter because healthcare decisions rarely depend on one signal alone.",
          "A strong medical AI tool respects human override and preserves accountability.",
          "Safety, privacy, explainability, and clinical usability are core design requirements, not optional extras.",
          "The most effective medical AI products are designed as careful collaborators inside real clinical processes."
        ],
        story:
          "The player enters The Care Pavilion, where every signal must be shown responsibly because people depend on it."
      },
      {
        id: "autonomous-agents",
        order: 4,
        x: 735,
        y: 596,
        title: "Autonomous Agents",
        topic: "The Mission Lodge",
        summary:
          "Autonomous agents are AI systems that can plan, act, observe results, and continue toward a goal over multiple steps. Designing them is difficult because the designer is no longer shaping only a single response. They are shaping memory, task decomposition, permissions, monitoring, rollback behavior, and the boundaries of autonomy.",
        simple:
          "An autonomous agent is not just a model that answers once. It is a system that can keep working, make intermediate decisions, and sometimes use tools on its own.",
        project: "Research Assistant Agent",
        searchTerms: [
          "autonomous AI agent design",
          "multi-step agent workflow UX",
          "agent safety and control design"
        ],
        code: `goal = "prepare report"
tasks = ["search sources", "summarize findings", "draft outline"]

for task in tasks:
    print("Agent executes:", task)

print("Goal complete:", goal)`,
        steps: [
          "Define the scope of autonomy and what the agent may do without confirmation.",
          "Break work into observable steps so progress can be reviewed.",
          "Attach memory, tools, and state only where they are genuinely useful.",
          "Design checkpoints, stop conditions, and escalation paths for risky actions.",
          "Measure not only completion but also correctness, controllability, and recovery from errors."
        ],
        bullets: [
          "Agent design must make behavior legible, or users will not know what is happening or why.",
          "Permissions and confirmations are product design decisions with major safety consequences.",
          "A useful agent should know when to continue, when to ask, and when to stop.",
          "Memory design matters because stale or wrong memory can create long chains of bad decisions.",
          "The best agents feel capable while still remaining reviewable and interruptible."
        ],
        story:
          "The player enters The Mission Lodge, where AI helpers plan routes, take actions, and must stay under wise supervision."
      },
      {
        id: "robot-control",
        order: 5,
        x: 1030,
        y: 608,
        title: "Robot Control",
        topic: "The Motion Workshop",
        summary:
          "Robot control is where AI design meets physical action. A robot system must translate perception and planning into movement that is stable, safe, and responsive. Designing these systems means caring about timing, sensor noise, hardware limits, human proximity, fallback behavior, and the relationship between high-level goals and low-level motor commands.",
        simple:
          "A robot is not only deciding what to do. It also has to do it in the real world, where movement can be delayed, blocked, or unsafe.",
        project: "Warehouse Robot Controller",
        searchTerms: [
          "robot control system design",
          "human robot interaction control safety",
          "autonomous robot workflow design"
        ],
        code: `obstacle_detected = True

if obstacle_detected:
    command = "stop and re-route"
else:
    command = "move forward"

print(command)`,
        steps: [
          "Connect perception, planning, and actuation into one reliable loop.",
          "Handle delays, sensor noise, and unexpected physical conditions.",
          "Define safe behavior for collisions, failures, and emergency stops.",
          "Decide what should be autonomous versus what requires human approval.",
          "Test the system in real conditions, not only ideal lab setups."
        ],
        bullets: [
          "Physical systems need stronger safety margins because the cost of error is often immediate and visible.",
          "Control design should include predictable fallback states such as stop, pause, or manual takeover.",
          "Latency and timing matter much more when the system controls movement rather than text.",
          "Robot products often require both autonomy and clear human supervision tools.",
          "Well-designed robot control feels smooth, trustworthy, and safe even when the world becomes messy."
        ],
        story:
          "The player reaches The Motion Workshop, where intelligence must become safe movement in the real world."
      },
      {
        id: "decision-support",
        order: 6,
        x: 1240,
        y: 486,
        title: "Decision-Support Systems",
        topic: "The Strategy Hall",
        summary:
          "Decision-support systems are AI tools that help people evaluate options, compare scenarios, and act with better information. Their design challenge is subtle: the tool should improve judgment without replacing it blindly. The system must present evidence, uncertainty, alternatives, and rationale in a way that fits how people actually make decisions under pressure.",
        simple:
          "A decision-support tool should help a human think better, not hide the reasoning behind a recommendation.",
        project: "Supply Chain Planning Dashboard",
        searchTerms: [
          "decision support AI dashboard design",
          "AI recommendation explanation interface",
          "human decision support system UX"
        ],
        code: `options = {
    "plan_a": {"cost": 12, "risk": 3},
    "plan_b": {"cost": 9, "risk": 6}
}

for name, values in options.items():
    print(name, values)`,
        steps: [
          "Identify the human decision and the context in which it happens.",
          "Present comparisons, tradeoffs, and evidence instead of a single opaque answer.",
          "Show assumptions and uncertainty so the user can judge confidence.",
          "Support scenario exploration when decisions involve multiple variables.",
          "Design outputs that fit real business or operational workflows."
        ],
        bullets: [
          "These systems are strongest when they augment human judgment instead of pretending to replace it entirely.",
          "Explanations should be actionable, not just technically correct.",
          "Scenario comparison is often more valuable than one final recommendation.",
          "Users need to understand the data and assumptions behind a suggestion before trusting it.",
          "A good decision-support system helps people think more clearly under complexity."
        ],
        story:
          "The player enters The Strategy Hall, where every option has tradeoffs and the smartest path is the one that stays visible."
      },
      {
        id: "human-centered-ai",
        order: 7,
        x: 1414,
        y: 293,
        title: "Human-Centered AI",
        topic: "The Trust Meadow",
        summary:
          "Human-centered AI is the design philosophy that asks a simple but powerful question: how do we build AI around human needs, limits, values, and dignity? It combines usability, transparency, accessibility, safety, consent, and accountability. Instead of asking only what the model can do, it asks whether the overall experience helps people in a responsible way.",
        simple:
          "Human-centered AI means the system is designed around people first, not around model capability first.",
        project: "Inclusive AI Assistant Design Review",
        searchTerms: [
          "human centered AI design",
          "responsible AI user experience",
          "trust and transparency in AI products"
        ],
        code: `design_checks = [
    "clear purpose",
    "user control",
    "transparent limits",
    "safe fallback"
]

for check in design_checks:
    print("review:", check)`,
        steps: [
          "Understand real user needs, environments, and vulnerabilities.",
          "Design clear controls, expectations, and consent points.",
          "Communicate limitations, uncertainty, and data usage honestly.",
          "Make the system accessible and understandable for diverse users.",
          "Review the product for fairness, trust, and real human impact."
        ],
        bullets: [
          "Human-centered AI goes beyond usability and asks whether the system respects autonomy and wellbeing.",
          "Transparency is valuable when it helps users make better choices, not when it overwhelms them with jargon.",
          "Control features such as edit, retry, override, and opt-out are part of respectful AI design.",
          "Accessibility matters because AI should not only work for ideal users in ideal situations.",
          "The strongest AI products succeed because they are helpful, understandable, and aligned with human goals."
        ],
        story:
          "The player reaches The Trust Meadow, where every powerful tool must prove it serves people well."
      }
    ]
  },
  levelFive: {
    width: 1759,
    height: 894,
    start: { x: 18, y: 784 },
    home: { x: 1577, y: 170 },
    flags: [
      {
        id: "algorithms",
        order: 1,
        x: 117,
        y: 652,
        title: "Algorithms",
        topic: "The Route Engine",
        summary:
          "Artificial Intelligence is deeply connected to algorithms because every intelligent behavior must ultimately be implemented as a procedure that transforms inputs into outputs. Search, sorting, graph traversal, optimization, dynamic programming, and probabilistic inference all depend on algorithmic thinking. In AI, the question is rarely only can the model do this. The question is also what algorithmic structure makes that possible efficiently and reliably.",
        simple:
          "AI may look magical from the outside, but inside it relies on algorithms: step-by-step methods for exploring choices, updating beliefs, ranking options, and finding good answers.",
        project: "Pathfinding and Search Visualizer",
        searchTerms: [
          "AI algorithms and graph search",
          "A star algorithm in artificial intelligence",
          "search algorithms computer science AI"
        ],
        code: `graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D"],
    "D": []
}

queue = ["A"]
visited = []

while queue:
    node = queue.pop(0)
    if node not in visited:
        visited.append(node)
        queue.extend(graph[node])

print(visited)`,
        steps: [
          "Define the problem and the search space or structure.",
          "Choose an algorithmic strategy such as brute force, heuristic search, or dynamic programming.",
          "Measure time, memory, and solution quality.",
          "Tune the tradeoff between exactness and efficiency.",
          "Use the algorithm as a foundation for higher-level AI behavior."
        ],
        bullets: [
          "Search algorithms are central in planning, games, robotics, and recommendation ranking.",
          "Heuristics matter because exact search is often too expensive in real AI systems.",
          "Graph algorithms appear in routing, dependency reasoning, and knowledge traversal.",
          "Optimization algorithms connect directly to model training and decision quality.",
          "A strong AI engineer usually thinks like an algorithm designer as much as like a model user."
        ],
        story:
          "The player enters The Route Engine, where every smart result depends on choosing the right procedure underneath."
      },
      {
        id: "software-engineering",
        order: 2,
        x: 278,
        y: 366,
        title: "Software Engineering",
        topic: "The Product Forge",
        summary:
          "AI systems become useful in the real world only when they are wrapped in solid software engineering. Models alone are not products. Real AI applications need APIs, testing, observability, deployment pipelines, rollback strategies, monitoring, documentation, permissions, and maintenance. Software engineering is what turns an experiment into something stable enough that users and teams can rely on it.",
        simple:
          "A powerful model without good engineering is often just a demo. Software engineering makes AI dependable, testable, and maintainable.",
        project: "AI Support Tool in Production",
        searchTerms: [
          "software engineering for AI systems",
          "mlops and application engineering",
          "productionizing machine learning"
        ],
        code: `def generate_reply(user_message):
    if not user_message:
        return "Please enter a message."
    return "Processing request: " + user_message

print(generate_reply("Summarize this report"))`,
        steps: [
          "Define interfaces between the model, application logic, and data sources.",
          "Add tests for prompts, business rules, and failure paths.",
          "Instrument logging and monitoring so production behavior is visible.",
          "Build deployment and rollback workflows for safe iteration.",
          "Keep the system maintainable as models, prompts, and requirements evolve."
        ],
        bullets: [
          "Versioning matters for prompts, datasets, models, and evaluation logic.",
          "Observability is critical because AI failures are often subtle and context-dependent.",
          "Fallback behavior and graceful degradation are essential in user-facing AI.",
          "Testing AI systems includes both deterministic checks and quality evaluation workflows.",
          "Software engineering gives AI longevity, reliability, and team-scale collaboration."
        ],
        story:
          "The player reaches The Product Forge, where raw model power becomes software people can truly use."
      },
      {
        id: "hci",
        order: 3,
        x: 528,
        y: 126,
        title: "Human-Computer Interaction",
        topic: "The Interface Meadow",
        summary:
          "Human-Computer Interaction connects AI to the way people actually experience systems. HCI asks how interfaces should present AI outputs, uncertainty, controls, explanations, and feedback loops so that users can understand what is happening and act confidently. AI may compute the answer, but HCI determines whether that answer is usable, trusted, and aligned with human workflow.",
        simple:
          "An AI system is only helpful if people can understand it, control it, and work with it comfortably.",
        project: "Human-Centered Writing Assistant",
        searchTerms: [
          "HCI and AI design",
          "human computer interaction in intelligent systems",
          "AI interface trust and usability"
        ],
        code: `response = {
    "answer": "Recommended action: review manually",
    "confidence": 0.71
}

print(response["answer"])
print("Confidence:", response["confidence"])`,
        steps: [
          "Understand the user's context, goals, and constraints.",
          "Design clear controls, feedback, and explanation surfaces.",
          "Show uncertainty and system limits in an understandable way.",
          "Reduce friction while preserving user agency.",
          "Test the experience with real users and refine based on behavior."
        ],
        bullets: [
          "HCI shapes trust because users respond to interface behavior, not only to backend quality.",
          "Good interaction design helps users recover from AI mistakes instead of getting stuck.",
          "Explanations should support decision making, not simply add technical noise.",
          "Interfaces must balance automation and control so users stay confident without being overwhelmed.",
          "AI often succeeds or fails at the interaction layer, not just at the model layer."
        ],
        story:
          "The player crosses The Interface Meadow, where intelligence becomes meaningful only when humans can work with it naturally."
      },
      {
        id: "data-science",
        order: 4,
        x: 756,
        y: 185,
        title: "Data Science",
        topic: "The Signal Observatory",
        summary:
          "AI is tightly linked to Data Science because models are only as useful as the data, analysis, and interpretation behind them. Data Science contributes data cleaning, feature understanding, statistical reasoning, experimentation, visualization, and business interpretation. It helps answer whether the data is reliable, what patterns exist, what bias may be present, and how results should be read in context.",
        simple:
          "Data Science helps AI understand the material it learns from and helps humans understand the results AI produces.",
        project: "Customer Churn Analysis + Predictor",
        searchTerms: [
          "AI and data science relationship",
          "data analysis before machine learning",
          "feature engineering and AI systems"
        ],
        code: `sales = [12, 15, 18, 16, 21]
average_sales = sum(sales) / len(sales)

print("Average:", average_sales)
print("Max:", max(sales))`,
        steps: [
          "Collect and inspect the data before modeling starts.",
          "Profile missing values, outliers, and distribution shifts.",
          "Transform raw data into meaningful features or representations.",
          "Analyze results statistically after training and evaluation.",
          "Communicate findings in a way that supports decisions."
        ],
        bullets: [
          "Feature engineering and exploratory data analysis often determine whether a model will succeed.",
          "Data Science helps separate signal from noise before AI ever begins training.",
          "Interpretation matters because a model score without context can mislead teams.",
          "Visualization is often needed to reveal drift, imbalance, or hidden patterns.",
          "AI and Data Science reinforce each other: one learns patterns, the other explains and validates them."
        ],
        story:
          "The player climbs The Signal Observatory, where raw data becomes insight before intelligence can emerge."
      },
      {
        id: "databases",
        order: 5,
        x: 628,
        y: 525,
        title: "Databases",
        topic: "The Memory Vault",
        summary:
          "AI systems depend on databases because intelligence in applications often requires structured, searchable, and persistent information. Models generate responses, but databases store facts, user records, logs, knowledge bases, embeddings, permissions, and historical state. Many AI products are only possible because they combine model reasoning with reliable data retrieval and storage.",
        simple:
          "A model may think, but a database remembers. Together they make AI systems more useful and grounded.",
        project: "AI Knowledge Assistant with Retrieval",
        searchTerms: [
          "AI and databases connection",
          "retrieval augmented generation database",
          "vector database AI applications"
        ],
        code: `users = {
    "ana": {"role": "admin"},
    "mihai": {"role": "viewer"}
}

print(users["ana"]["role"])`,
        steps: [
          "Store structured or unstructured information in a stable form.",
          "Retrieve relevant records when the AI needs context.",
          "Maintain permissions, consistency, and update rules.",
          "Use indexing or vector search to make access efficient.",
          "Keep application state and history available across sessions."
        ],
        bullets: [
          "Traditional databases support transactions, consistency, and business logic around AI workflows.",
          "Vector databases help retrieval systems find semantically similar content.",
          "A grounded AI product often relies on database retrieval more than on model memory alone.",
          "Data freshness, schema design, and access control all affect AI behavior.",
          "Databases are one of the main reasons modern AI systems can be both dynamic and trustworthy."
        ],
        story:
          "The player enters The Memory Vault, where stored knowledge gives AI something stable to stand on."
      },
      {
        id: "cloud-distributed",
        order: 6,
        x: 849,
        y: 795,
        title: "Cloud / Distributed Systems",
        topic: "The Scale Gateway",
        summary:
          "AI connects to Cloud and Distributed Systems because modern workloads are often too large for one machine, one process, or one location. Training, inference, retrieval, streaming data, agent orchestration, monitoring, and tool use frequently require distributed infrastructure. Cloud platforms provide elasticity, storage, deployment speed, and access to specialized compute such as GPUs.",
        simple:
          "Large AI systems need to run across many services and machines so they can stay fast, scalable, and available.",
        project: "Distributed Inference Service",
        searchTerms: [
          "cloud systems for AI",
          "distributed machine learning infrastructure",
          "serving large models at scale"
        ],
        code: `requests = [120, 180, 90]
servers = 3
average_load = sum(requests) / servers

print("Average load per server:", average_load)`,
        steps: [
          "Break the workload across services such as API, retrieval, model inference, and storage.",
          "Use distributed infrastructure to scale traffic and computation.",
          "Manage latency, retries, failures, and synchronization.",
          "Deploy resources elastically depending on demand.",
          "Monitor system health across many components."
        ],
        bullets: [
          "Cloud infrastructure is often what makes production AI affordable and practical at changing scale.",
          "Distributed design is essential when models, data, and users are all large or geographically spread.",
          "Inference pipelines frequently depend on many services, not only on the model endpoint itself.",
          "Scalability must be balanced with cost, latency, and resilience.",
          "AI becomes a real platform capability when it is integrated with strong distributed systems thinking."
        ],
        story:
          "The player reaches The Scale Gateway, where intelligence spreads across many machines to serve many people."
      },
      {
        id: "cybersecurity",
        order: 7,
        x: 1086,
        y: 561,
        title: "Cybersecurity",
        topic: "The Defense Bastion",
        summary:
          "Cybersecurity is closely tied to AI because intelligent systems both depend on secure infrastructure and create new attack surfaces. Prompts, retrieved documents, training data, APIs, plugins, agent permissions, and user records can all become vectors for misuse or compromise. Secure AI design therefore includes access control, safe tool usage, input validation, auditability, and response planning.",
        simple:
          "An AI system is not only something that can help defend systems. It is also something that must itself be protected.",
        project: "Secure Internal AI Assistant",
        searchTerms: [
          "cybersecurity for AI systems",
          "prompt injection security",
          "secure agent design artificial intelligence"
        ],
        code: `user_role = "viewer"
requested_action = "delete_record"

if user_role != "admin":
    print("Access denied")
else:
    print("Action allowed")`,
        steps: [
          "Identify what the AI can access, modify, or expose.",
          "Constrain permissions and validate risky inputs.",
          "Protect prompts, secrets, logs, and retrieved content.",
          "Monitor for abuse, leakage, or malicious tool use.",
          "Prepare rollback and incident response paths."
        ],
        bullets: [
          "Prompt injection and tool abuse are especially important in agentic systems.",
          "Security boundaries must exist outside the model because the model itself should not be treated as a perfect guard.",
          "Logs and traces are valuable for both debugging and post-incident analysis.",
          "Data security and model security overlap when training sets or retrieved context contain sensitive information.",
          "AI and cybersecurity are connected both defensively and offensively, which makes design discipline essential."
        ],
        story:
          "The player enters The Defense Bastion, where every capability must be protected before it can be trusted."
      },
      {
        id: "theory-computation",
        order: 8,
        x: 1262,
        y: 364,
        title: "Theory of Computation",
        topic: "The Limits Tower",
        summary:
          "Theory of Computation connects to AI by asking what can be computed at all, how hard certain problems are, and what limits exist for formal systems. While AI is often practical and experimental, it still depends on deep theoretical questions about computability, complexity classes, formal languages, automata, and the difference between tractable and intractable problems.",
        simple:
          "Theory of Computation reminds AI that not every problem is solvable quickly, neatly, or even at all.",
        project: "Complexity and Search Demo",
        searchTerms: [
          "theory of computation and AI",
          "complexity theory artificial intelligence",
          "computability limits machine intelligence"
        ],
        code: `def grows_quickly(n):
    return 2 ** n

for value in range(5):
    print(value, grows_quickly(value))`,
        steps: [
          "Define the problem formally so its structure becomes analyzable.",
          "Reason about whether it is computable or decidable.",
          "Estimate complexity and scalability in the worst or average case.",
          "Use approximations or heuristics when exact computation is too expensive.",
          "Let theoretical limits guide practical system design choices."
        ],
        bullets: [
          "Complexity classes explain why some search and optimization tasks explode in difficulty.",
          "Formal language theory supports parsing, program analysis, and symbolic reasoning systems.",
          "Computability theory frames the boundaries of what algorithms can achieve in principle.",
          "Heuristics in AI often exist precisely because theory shows exact solutions may be infeasible.",
          "Theory of Computation gives AI a disciplined understanding of both power and limitation."
        ],
        story:
          "The player climbs The Limits Tower, where AI learns not only what can be built, but what the laws of computation allow."
      }
    ]
  },
  levelSix: {
    width: 1759,
    height: 894,
    start: { x: -56, y: 602 },
    hubStop: { x: 117, y: 602 },
    museumPortal: { x: 868, y: 414 },
    museumStop: { x: 882, y: 422 },
    venuesGuide: { x: 878, y: 776 },
    venuesStop: { x: 878, y: 742 },
    worldReturn: { x: 1522, y: 570 },
    routes: {
      hubToMuseum: [
        { x: 255, y: 515 },
        { x: 430, y: 470 },
        { x: 640, y: 435 },
        { x: 790, y: 420 },
        { x: 882, y: 422 }
      ],
      hubToVenues: [
        { x: 210, y: 650 },
        { x: 385, y: 712 },
        { x: 610, y: 752 },
        { x: 760, y: 754 },
        { x: 878, y: 742 }
      ],
      hubToWorld: [
        { x: 255, y: 565 },
        { x: 480, y: 515 },
        { x: 770, y: 476 },
        { x: 1080, y: 500 },
        { x: 1325, y: 548 },
        { x: 1522, y: 570 }
      ],
      museumToWorld: [
        { x: 1030, y: 428 },
        { x: 1260, y: 470 },
        { x: 1522, y: 570 }
      ],
      venuesToWorld: [
        { x: 1035, y: 700 },
        { x: 1280, y: 620 },
        { x: 1522, y: 570 }
      ],
      museumToVenues: [
        { x: 790, y: 420 },
        { x: 640, y: 435 },
        { x: 430, y: 470 },
        { x: 255, y: 515 },
        { x: 117, y: 602 },
        { x: 210, y: 650 },
        { x: 385, y: 712 },
        { x: 610, y: 752 },
        { x: 760, y: 754 },
        { x: 878, y: 742 }
      ],
      venuesToMuseum: [
        { x: 760, y: 754 },
        { x: 610, y: 752 },
        { x: 385, y: 712 },
        { x: 210, y: 650 },
        { x: 117, y: 602 },
        { x: 255, y: 515 },
        { x: 430, y: 470 },
        { x: 640, y: 435 },
        { x: 790, y: 420 },
        { x: 882, y: 422 }
      ],
      worldToMuseum: [
        { x: 1320, y: 548 },
        { x: 1090, y: 500 },
        { x: 882, y: 422 }
      ],
      worldToVenues: [
        { x: 1290, y: 624 },
        { x: 1040, y: 704 },
        { x: 878, y: 742 }
      ]
    }
  },
  levelSixMuseum: {
    width: 1759,
    height: 894,
    start: { x: 880, y: 520 },
    exit: { x: 1468, y: 572 },
    figures: [
      {
        id: "alan-turing",
        order: 1,
        x: 278,
        y: 224,
        stopX: 278,
        stopY: 352,
        name: "Alan Turing",
        years: "1912-1954",
        image: "assets/alan-turing.png",
        summary:
          "Alan Turing is one of the foundational thinkers behind modern computing and, by extension, Artificial Intelligence. Long before practical AI systems existed, he asked whether machines could think and reframed the question in a way that made it testable.",
        contributions: [
          "He proposed what later became known as the Turing Test, a landmark idea for evaluating intelligent machine behavior through conversation.",
          "He helped define the theoretical model of computation through the Turing machine, which shaped the way Computer Science reasons about algorithms and computability.",
          "His work connected logic, mathematics, code-breaking, and machine reasoning into a single intellectual foundation that AI still relies on.",
          "He showed that intelligence could be discussed as a computational process rather than as something purely mystical or biological."
        ],
        significance: [
          "Turing gave AI one of its first serious philosophical and scientific entry points.",
          "He made it possible to think about machine intelligence in formal, computational terms.",
          "Many later AI debates about language, reasoning, and intelligence begin from questions he raised."
        ]
      },
      {
        id: "geoffrey-hinton",
        order: 2,
        x: 574,
        y: 224,
        stopX: 574,
        stopY: 352,
        name: "Geoffrey Hinton",
        years: "1947-present",
        image: "assets/geoffrey-hinton.png",
        summary:
          "Geoffrey Hinton is one of the central figures behind the revival of neural networks and deep learning. At a time when many researchers had lost faith in connectionist methods, he continued developing ideas that later became essential to modern AI.",
        contributions: [
          "He advanced backpropagation and neural network learning at a time when these methods were not widely accepted.",
          "His research on distributed representations helped shape how deep models learn compact internal features.",
          "He contributed to breakthroughs in deep belief networks and representation learning that helped re-legitimize neural methods.",
          "His influence strongly shaped the modern deep learning movement used in vision, language, and multimodal AI."
        ],
        significance: [
          "Without Hinton's persistence, the current deep learning era might have arrived much later.",
          "He helped move neural networks from a niche research direction to the center of AI progress.",
          "His ideas influenced both the academic world and large-scale industrial AI systems."
        ]
      },
      {
        id: "yoshua-bengio",
        order: 3,
        x: 863,
        y: 224,
        stopX: 863,
        stopY: 352,
        name: "Yoshua Bengio",
        years: "1964-present",
        image: "assets/yoshua-bengio.png",
        summary:
          "Yoshua Bengio is one of the most important researchers in modern deep learning, especially in representation learning, language modeling, and the theory of how neural systems generalize from data.",
        contributions: [
          "He helped develop the mathematical and practical foundations of deep learning and representation learning.",
          "His work on language models contributed to the long path that eventually led toward the transformer era and large language models.",
          "He explored how networks learn useful internal abstractions rather than only raw input-output mappings.",
          "He has also been a strong voice in discussions around safe and socially responsible AI."
        ],
        significance: [
          "Bengio helped show why depth and learned representation matter in powerful AI systems.",
          "His work influenced both practical systems and the conceptual understanding of deep models.",
          "He is one of the researchers most associated with the scientific core of modern AI learning systems."
        ]
      },
      {
        id: "stuart-russell",
        order: 4,
        x: 1182,
        y: 224,
        stopX: 1182,
        stopY: 352,
        name: "Stuart Russell",
        years: "1962-present",
        image: "assets/stuart-russell.png",
        summary:
          "Stuart Russell is one of the most influential voices in AI education, reasoning systems, rational agents, and AI safety. He helped define how generations of students understand the structure of the field.",
        contributions: [
          "He co-authored one of the most influential AI textbooks ever written, helping organize the field around core concepts such as agents, search, reasoning, uncertainty, and learning.",
          "His work in probabilistic reasoning and decision making helped strengthen AI as a formal discipline rather than only a collection of techniques.",
          "He has been a leading figure in the modern conversation about beneficial and aligned AI.",
          "He helped popularize the rational agent framework as a unifying way to describe intelligent systems."
        ],
        significance: [
          "Russell shaped both how AI is taught and how its risks are discussed.",
          "He helped connect classical AI ideas with modern safety concerns.",
          "His influence is visible both in research and in the conceptual map students use to learn the subject."
        ]
      },
      {
        id: "marvin-minsky",
        order: 5,
        x: 1468,
        y: 224,
        stopX: 1468,
        stopY: 352,
        name: "Marvin Minsky",
        years: "1927-2016",
        image: "assets/marvin-minsky.png",
        summary:
          "Marvin Minsky was one of the early architects of AI as a field. He helped establish AI as a serious academic pursuit and was deeply involved in its symbolic, cognitive, and interdisciplinary vision.",
        contributions: [
          "He co-founded the MIT AI Lab, one of the most important institutions in early AI research.",
          "He worked on symbolic reasoning, perception, knowledge structures, and theories of mind.",
          "His ideas about intelligence as a society of interacting processes influenced how researchers think about modular cognition.",
          "He helped build the intellectual ambition of early AI by arguing that human-like intelligence could be studied computationally."
        ],
        significance: [
          "Minsky was central in shaping the identity of AI during its formative decades.",
          "He pushed AI beyond narrow engineering and toward broad theories of mind and intelligence.",
          "Many early debates about symbolic AI, cognition, and machine thought passed through his work."
        ]
      },
      {
        id: "john-mccarthy",
        order: 6,
        x: 304,
        y: 736,
        stopX: 304,
        stopY: 610,
        name: "John McCarthy",
        years: "1927-2011",
        image: "assets/john-mccarthy.png",
        summary:
          "John McCarthy is often called the person who gave the field its name. He was a foundational architect of Artificial Intelligence as an academic discipline and helped define its early symbolic and logical direction.",
        contributions: [
          "He coined the term Artificial Intelligence, helping establish the field as a distinct research area.",
          "He was a major contributor to symbolic AI and formal reasoning approaches.",
          "He created the Lisp programming language, which became one of the most important languages in early AI research.",
          "He helped frame intelligence as something that could be represented, manipulated, and reasoned about computationally."
        ],
        significance: [
          "McCarthy helped give AI both its identity and some of its earliest technical tools.",
          "His influence is especially strong in the history of symbolic methods and knowledge representation.",
          "The conceptual structure of early AI owes a great deal to his vision."
        ]
      },
      {
        id: "judea-pearl",
        order: 7,
        x: 590,
        y: 736,
        stopX: 590,
        stopY: 610,
        name: "Judea Pearl",
        years: "1936-present",
        image: "assets/judea-pearl.png",
        summary:
          "Judea Pearl transformed AI by making uncertainty and causality more formal and more useful. He is one of the most important figures in probabilistic reasoning, Bayesian networks, and causal inference.",
        contributions: [
          "He pioneered Bayesian networks as a practical and elegant way to reason under uncertainty.",
          "He helped make probabilistic reasoning central to AI instead of treating it as secondary.",
          "His work on causality pushed AI beyond correlation and toward understanding what causes what.",
          "He influenced fields far beyond AI, including statistics, medicine, economics, and social science."
        ],
        significance: [
          "Pearl helped AI reason more intelligently in uncertain and real-world environments.",
          "His work made formal causal thinking one of the most powerful tools in modern computational reasoning.",
          "He changed how people think about explanation, intervention, and counterfactual analysis."
        ]
      },
      {
        id: "yann-lecun",
        order: 8,
        x: 884,
        y: 736,
        stopX: 884,
        stopY: 610,
        name: "Yann LeCun",
        years: "1960-present",
        image: "assets/yann-lecun.png",
        summary:
          "Yann LeCun is one of the researchers most associated with modern computer vision and deep learning. His work on convolutional neural networks helped make neural methods highly effective for images and pattern recognition.",
        contributions: [
          "He pioneered convolutional neural networks, which became foundational in image recognition.",
          "His work demonstrated how learned hierarchical visual features could outperform hand-crafted rules.",
          "He influenced large parts of modern machine perception, from document reading to visual recognition.",
          "He also shaped public and industrial understanding of large-scale deep learning systems."
        ],
        significance: [
          "LeCun helped build the bridge from early neural ideas to practical visual AI at scale.",
          "His work made deep learning central to computer vision.",
          "Many modern systems for image understanding grew from ideas he advanced."
        ]
      },
      {
        id: "fei-fei-li",
        order: 9,
        x: 1165,
        y: 736,
        stopX: 1165,
        stopY: 610,
        name: "Fei-Fei Li",
        years: "1976-present",
        image: "assets/fei-fei-li.png",
        summary:
          "Fei-Fei Li is a major figure in computer vision and AI education, known especially for helping create the data foundations that enabled modern visual deep learning.",
        contributions: [
          "She led ImageNet, one of the most influential datasets in AI history, which catalyzed major progress in computer vision.",
          "Her work helped show how large, well-structured datasets can transform model capability.",
          "She has contributed strongly to vision research, AI education, and human-centered AI discussions.",
          "She helped connect technical progress with questions of social impact and responsible use."
        ],
        significance: [
          "ImageNet changed the trajectory of vision research and accelerated the deep learning boom.",
          "Fei-Fei Li's work shows how data infrastructure can be as transformative as model architecture.",
          "She is also one of the clearest voices connecting AI progress to human values."
        ]
      },
      {
        id: "andrew-ng",
        order: 10,
        x: 1441,
        y: 736,
        stopX: 1441,
        stopY: 610,
        name: "Andrew Ng",
        years: "1976-present",
        image: "assets/andrew-ng.png",
        summary:
          "Andrew Ng has been one of the most influential educators and builders in modern AI. He helped bring machine learning and deep learning to a global audience and played a major role in translating research into practical adoption.",
        contributions: [
          "He helped popularize machine learning worldwide through teaching, courses, and accessible explanations.",
          "He has been central in building bridges between AI research, startups, education, and industry practice.",
          "His work encouraged many learners and teams to move from theory into real AI implementation.",
          "He strongly influenced the applied AI ecosystem by showing how to build useful systems, not only publish papers."
        ],
        significance: [
          "Andrew Ng expanded the reach of AI by educating enormous numbers of students and practitioners.",
          "He helped make AI feel actionable and learnable for engineers around the world.",
          "His contribution is especially visible in the spread of practical machine learning culture."
        ]
      }
    ]
  },
  levelSixVenues: {
    width: 1759,
    height: 894,
    start: { x: 116, y: 446 },
    exit: { x: 1586, y: 596 },
    exitStop: { x: 1496, y: 596 },
    items: [
      {
        id: "book-1",
        order: 1,
        kind: "book",
        x: 361,
        y: 396,
        stopX: 361,
        stopY: 320,
        title: "Artificial Intelligence Journal",
        image: "assets/ancient_book.png",
        groupIntro:
          "Journals are different from conferences. Conferences usually present the newest ideas quickly, while journals often publish more detailed and deeply analyzed research. In AI, both conferences and journals are important.",
        summary:
          "The Artificial Intelligence Journal is a respected journal that publishes research from many areas of AI. It includes topics such as reasoning, machine learning, computer vision, natural language processing, robotics, planning, and knowledge representation.",
        focus: [
          "It covers a broad range of AI themes, not just one narrow specialty.",
          "It is a strong place for detailed and carefully analyzed research.",
          "It helps readers understand how different AI subfields connect to one another."
        ],
        significance: [
          "It shows that AI research includes long-form, complex scientific work, not only short announcements.",
          "It is useful for students who want a serious understanding of the structure of AI research.",
          "It represents the more formal and deeply reasoned side of the field."
        ],
        interestingFact:
          "This journal is useful for complex and detailed AI research, not only short experimental results."
      },
      {
        id: "book-2",
        order: 2,
        kind: "book",
        x: 628,
        y: 374,
        stopX: 628,
        stopY: 298,
        title: "Journal of Machine Learning Research",
        image: "assets/ancient_book.png",
        summary:
          "JMLR is one of the most important journals in Machine Learning. It publishes high-quality research about learning algorithms, mathematical methods, models, and applications.",
        focus: [
          "It is strongly connected to the mathematical and algorithmic side of learning from data.",
          "It includes both theoretical ideas and practical machine learning systems.",
          "It is widely used by students, researchers, and people building AI tools."
        ],
        significance: [
          "It helps explain how machine learning became a central pillar of modern AI.",
          "It is valuable for understanding models, data, and evaluation in depth.",
          "It gives a strong academic picture of how learning systems are designed and studied."
        ],
        interestingFact:
          "JMLR is open access, which means that students and researchers can read many articles for free."
      },
      {
        id: "book-3",
        order: 3,
        kind: "book",
        x: 880,
        y: 364,
        stopX: 880,
        stopY: 288,
        title: "Machine Learning Journal",
        image: "assets/ancient_book.png",
        summary:
          "Machine Learning Journal focuses on computational methods that allow computers to learn from data. It includes theoretical studies, practical experiments, and new learning algorithms.",
        focus: [
          "It studies how models learn patterns from data in a computational way.",
          "It combines theory, experiments, and algorithm design.",
          "It helps explain the scientific foundations behind learning systems."
        ],
        significance: [
          "It is important because it does not only present success, but also tries to explain why methods work.",
          "It gives a deeper scientific understanding of learning algorithms.",
          "It helps connect practical AI systems with their theoretical basis."
        ],
        interestingFact:
          "This journal is important because it does not only show that a model works, but often explains why and how it works."
      },
      {
        id: "book-4",
        order: 4,
        kind: "book",
        x: 1141,
        y: 374,
        stopX: 1141,
        stopY: 298,
        title: "IEEE TPAMI",
        image: "assets/ancient_book.png",
        summary:
          "IEEE TPAMI is one of the most prestigious journals in computer vision, pattern recognition, and machine intelligence. It publishes research about image understanding, object detection, visual recognition, and intelligent systems.",
        focus: [
          "It is strongly linked to visual AI and the interpretation of images and scenes.",
          "It includes work on recognition, detection, segmentation, and intelligent analysis of visual data.",
          "It is a key journal for the bridge between AI and computer vision."
        ],
        significance: [
          "It matters because many real AI systems must understand images and video.",
          "It is directly relevant to technologies used in medicine, cars, surveillance, and object detection.",
          "It shows how serious visual intelligence research is developed and evaluated."
        ],
        interestingFact:
          "Many technologies related to face recognition, medical image analysis, autonomous cars, and object detection are connected to the research areas covered by TPAMI."
      },
      {
        id: "book-5",
        order: 5,
        kind: "book",
        x: 1380,
        y: 396,
        stopX: 1380,
        stopY: 320,
        title: "ACM Computing Surveys",
        image: "assets/ancient_book.png",
        summary:
          "ACM Computing Surveys is different from many other journals because it mainly publishes survey papers. A survey paper collects, explains, and compares many studies from one research area.",
        focus: [
          "It helps readers understand an entire field instead of one single experiment.",
          "It organizes what researchers already know and what remains unsolved.",
          "It is especially useful when you want a clear map of a large topic."
        ],
        significance: [
          "It is excellent for students, presentations, and research planning.",
          "It allows people to understand a big area before diving into very technical papers.",
          "It makes the structure of a domain easier to see and compare."
        ],
        interestingFact:
          "A good survey paper can be extremely useful because it works like a map of an entire field. It helps researchers understand what has already been done and what problems are still open."
      },
      {
        id: "video-1",
        order: 6,
        kind: "video",
        x: 361,
        y: 720,
        stopX: 361,
        stopY: 624,
        title: "NeurIPS",
        image: "assets/player_video.png",
        summary:
          "NeurIPS is one of the most famous and influential AI conferences in the world. It focuses on machine learning, deep learning, neural networks, statistics, optimization, generative AI, and applications of AI in science and society.",
        focus: [
          "It is a major place where breakthrough ideas in AI are first presented.",
          "It covers both mathematical foundations and cutting-edge applied systems.",
          "It is strongly associated with the rise of modern deep learning."
        ],
        significance: [
          "It helps people see where AI research is moving next.",
          "It is one of the strongest symbols of frontier AI research.",
          "It is highly relevant for anyone studying modern machine learning trends."
        ],
        interestingFact:
          "NeurIPS is often seen as a place where future AI trends appear first. Many ideas that later become popular in industry are first discussed at NeurIPS."
      },
      {
        id: "video-2",
        order: 7,
        kind: "video",
        x: 618,
        y: 737,
        stopX: 618,
        stopY: 641,
        title: "ICML",
        image: "assets/player_video.png",
        summary:
          "ICML is one of the main conferences dedicated to Machine Learning. It includes research about algorithms, predictive models, reinforcement learning, optimization, and data-based learning systems.",
        focus: [
          "It studies how machines learn from data and improve their behavior.",
          "It is important for both theoretical and applied machine learning research.",
          "It includes many ideas that later shape tools, models, and products."
        ],
        significance: [
          "It is central for understanding the scientific core of machine learning.",
          "It shows how learning systems are developed, compared, and improved.",
          "It is one of the best conferences for understanding data-driven AI."
        ],
        interestingFact:
          "ICML is especially important for people who want to understand how machines learn from data and improve their performance over time."
      },
      {
        id: "video-3",
        order: 8,
        kind: "video",
        x: 880,
        y: 742,
        stopX: 880,
        stopY: 646,
        title: "ICLR",
        image: "assets/player_video.png",
        summary:
          "ICLR focuses on how AI systems learn useful representations of data. For example, an AI model does not simply see a picture like a human. It learns patterns, shapes, colors, and relationships inside the image.",
        focus: [
          "It is deeply connected to deep learning, neural networks, embeddings, and large AI models.",
          "It studies how systems build internal representations from raw data.",
          "It is important for vision, language, multimodal AI, and generative systems."
        ],
        significance: [
          "It helps explain one of the core ideas behind modern AI success: learned representations.",
          "It is a major conference for understanding deep learning research culture.",
          "It is especially relevant for today's largest and most powerful models."
        ],
        interestingFact:
          "ICLR is very popular in deep learning research. Many papers about neural networks, embeddings, and large AI models are presented there."
      },
      {
        id: "video-4",
        order: 9,
        kind: "video",
        x: 1141,
        y: 732,
        stopX: 1141,
        stopY: 636,
        title: "AAAI",
        image: "assets/player_video.png",
        summary:
          "AAAI is both a scientific organization and a major AI conference. It covers a wide range of AI topics, such as reasoning, planning, robotics, machine learning, natural language processing, ethics, and intelligent systems.",
        focus: [
          "It covers both classical AI and modern AI directions.",
          "It is a broad conference that helps people see AI as a complete field.",
          "It includes work on reasoning, planning, ethics, agents, and learning systems."
        ],
        significance: [
          "It reminds us that AI is more than just neural networks.",
          "It is excellent for showing the diversity of research directions in the field.",
          "It connects symbolic reasoning, intelligent behavior, and modern systems."
        ],
        interestingFact:
          "AAAI is not only about modern deep learning. It also includes classical AI topics, such as logic, decision-making, and problem solving."
      },
      {
        id: "video-5",
        order: 10,
        kind: "video",
        x: 1395,
        y: 720,
        stopX: 1395,
        stopY: 624,
        title: "IJCAI",
        image: "assets/player_video.png",
        summary:
          "IJCAI is one of the oldest and most respected AI conferences. It brings together researchers from many areas of artificial intelligence, including machine learning, robotics, reasoning, planning, computer vision, and natural language processing.",
        focus: [
          "It gathers many AI subfields under one respected international event.",
          "It is useful for seeing the long-term development of AI research.",
          "It connects classical approaches with modern AI directions."
        ],
        significance: [
          "It shows the global and historical scale of the AI community.",
          "It is valuable for understanding how AI evolved across decades.",
          "It gives a strong historical ending to the conference section."
        ],
        interestingFact:
          "IJCAI started in 1969, so it has followed almost the entire history of AI - from symbolic AI to today's generative AI."
      }
    ]
  },
  levelEight: {
    width: 1759,
    height: 894,
    start: { x: 34, y: 500 },
    home: { x: 1702, y: 610 },
    flags: [
      {
        id: "classification",
        order: 1,
        x: 224,
        y: 349,
        title: "Classification",
        topic: "Important Problems",
        bodyIntro: [
          "Classification is one of the most important problems in Artificial Intelligence. In a classification task, the AI receives an input and must decide which category it belongs to. The categories are known in advance, and the model learns from examples how to place new data into the correct class.",
          "This problem appears everywhere in AI. An email can be classified as spam or not spam. A medical image can be classified as healthy or diseased. A comment can be classified as toxic or safe. Even face recognition systems often rely on classification steps."
        ],
        project: "Email Spam Classifier",
        searchTerms: [
          "AI classification examples",
          "spam classifier machine learning",
          "image classification AI project"
        ],
        code: `labels = ["spam", "not spam"]
message_features = [0.8, 0.1, 0.6]

predicted_label = "spam"
print("Prediction:", predicted_label)`,
        steps: [
          "Collect labeled examples for each class.",
          "Train a model to recognize the patterns that separate the classes.",
          "Give the trained model a new example.",
          "Compute which class best matches the new input.",
          "Return the final category as the output."
        ],
        bullets: [
          "Classification is essential because many real-world AI systems need clear category decisions.",
          "It is a bridge between raw data and actionable output.",
          "A good classifier can help automate repetitive decision tasks at scale."
        ],
        story:
          "The player enters the Gate of Categories, where every object must be sorted into the correct class before the path opens."
      },
      {
        id: "prediction",
        order: 2,
        x: 348,
        y: 165,
        title: "Prediction",
        topic: "Important Problems",
        bodyIntro: [
          "Prediction is the task of estimating something that is unknown, future, hidden, or incomplete based on patterns found in existing data. In AI, prediction is central because intelligent systems are often valuable precisely when they can anticipate an outcome before it happens.",
          "For example, an AI can predict tomorrow's sales, the probability that a patient will get a disease, whether a user will click on an ad, or how much traffic a road will have in an hour. Prediction problems are closely connected to probability, trends, features, and historical data."
        ],
        project: "House Price Predictor",
        searchTerms: [
          "prediction problem AI",
          "house price prediction machine learning",
          "forecasting AI example"
        ],
        code: `size = 120
rooms = 3

predicted_price = 95000
print("Predicted price:", predicted_price)`,
        steps: [
          "Collect past data where the real outcomes are known.",
          "Choose features that help explain the target value.",
          "Train a model to map features to outcomes.",
          "Test whether the predictions are close to reality.",
          "Use the model on new unseen cases."
        ],
        bullets: [
          "Prediction turns historical data into practical foresight.",
          "It is useful in business, medicine, logistics, agriculture, and education.",
          "Many AI systems are valuable because they help people act earlier and more intelligently."
        ],
        story:
          "In the Valley of Forecasts, the player learns that seeing patterns in the past helps reveal what may happen next."
      },
      {
        id: "language-understanding",
        order: 3,
        x: 551,
        y: 173,
        title: "Language Understanding",
        topic: "Important Problems",
        bodyIntro: [
          "Language understanding is one of the grand problems of AI. It means helping a machine interpret human language in a useful way, not just reading words as symbols, but understanding meaning, context, intention, and relationships between ideas.",
          "This is difficult because human language is ambiguous, emotional, contextual, and full of hidden assumptions. The same sentence can mean different things depending on tone, situation, or previous conversation. AI systems used in assistants, translation, summarization, question answering, and chatbots all depend on this problem."
        ],
        project: "Customer Support Question Analyzer",
        searchTerms: [
          "language understanding AI",
          "NLP question answering",
          "chatbot intent detection"
        ],
        code: `question = "Can you reset my password?"
intent = "account_help"

print("Detected intent:", intent)`,
        steps: [
          "Collect text examples and the meanings you want the system to detect.",
          "Convert words or sentences into numerical representations.",
          "Train a language model or classifier.",
          "Test if the system understands new sentences correctly.",
          "Use the result to answer, route, translate, or summarize."
        ],
        bullets: [
          "Language understanding is vital because humans communicate through language more than through code.",
          "It makes AI assistants, search tools, and educational systems much more useful.",
          "It is one of the key problems behind modern conversational AI."
        ],
        story:
          "The player reaches the Bridge of Meaning, where words are not enough unless the machine can understand what people truly mean."
      },
      {
        id: "image-recognition",
        order: 4,
        x: 482,
        y: 394,
        title: "Image Recognition",
        topic: "Important Problems",
        bodyIntro: [
          "Image recognition is the problem of allowing a computer to identify what appears in an image. Instead of seeing with human eyes, the AI works with pixels, patterns, features, and learned visual structures.",
          "This problem is important in medicine, autonomous driving, surveillance, robotics, agriculture, and digital platforms. A system may need to recognize a face, a traffic sign, a plant disease, a tumor, or a handwritten digit. In all these cases, the challenge is turning raw visual input into meaningful interpretation."
        ],
        project: "Plant Disease Image Recognizer",
        searchTerms: [
          "image recognition AI",
          "plant disease recognition",
          "computer vision classification project"
        ],
        code: `image_pixels = "leaf_photo"
prediction = "diseased"

print("Recognized class:", prediction)`,
        steps: [
          "Gather many labeled images.",
          "Resize or preprocess the images for the model.",
          "Train a vision model to recognize patterns.",
          "Evaluate the model on unseen images.",
          "Use the trained system to classify new pictures."
        ],
        bullets: [
          "Image recognition helps AI understand the visual world.",
          "It supports applications where seeing correctly is critical for safety or health.",
          "It is one of the strongest practical areas of modern AI."
        ],
        story:
          "At the Circle of Vision, the player sees that intelligent systems must learn how to recognize the world through images."
      },
      {
        id: "planning",
        order: 5,
        x: 460,
        y: 611,
        title: "Planning",
        topic: "Important Problems",
        bodyIntro: [
          "Planning is the AI problem of finding a sequence of actions that leads from a starting situation to a desired goal. It is not enough for the system to know facts; it must also decide what to do, in what order, and under what constraints.",
          "Planning appears in robotics, logistics, game AI, route systems, automation, and intelligent assistants. For example, a robot may need to move around obstacles, a warehouse system may need to optimize deliveries, or an AI agent may need to complete a multi-step task without wasting time."
        ],
        project: "Robot Delivery Planner",
        searchTerms: [
          "AI planning example",
          "path planning robot AI",
          "goal directed planning system"
        ],
        code: `start = "warehouse"
goal = "customer"
plan = ["pick package", "move to street", "deliver package"]

print("Plan:", plan)`,
        steps: [
          "Define the starting state and the goal.",
          "Describe the actions available to the system.",
          "Model the constraints and costs of each action.",
          "Search for a valid or optimal action sequence.",
          "Execute the plan and update if the environment changes."
        ],
        bullets: [
          "Planning turns AI from passive analysis into active behavior.",
          "It matters whenever a machine must make a sequence of decisions.",
          "It is a classic AI problem that still remains important in modern systems."
        ],
        story:
          "In the Route Forge, the player learns that intelligence is not just recognizing the world, but choosing the right chain of actions."
      },
      {
        id: "recommendation",
        order: 6,
        x: 681,
        y: 768,
        title: "Recommendation",
        topic: "Important Problems",
        bodyIntro: [
          "Recommendation is the AI problem of suggesting useful items, actions, or content to a user based on behavior, similarity, patterns, and context. It tries to answer the question: what is most helpful or relevant for this person right now?",
          "Recommendation systems appear in streaming platforms, online shops, social media, education apps, music platforms, and news feeds. They may recommend a movie, a product, a book, a lesson, or even the next best action for a user."
        ],
        project: "Movie Recommendation System",
        searchTerms: [
          "recommendation system AI",
          "movie recommendation machine learning",
          "content based recommendation example"
        ],
        code: `user_likes = ["science fiction", "robots"]
recommendation = "A new AI-themed movie"

print("Suggested item:", recommendation)`,
        steps: [
          "Collect user interactions or preferences.",
          "Represent items and users in a useful form.",
          "Learn patterns from similarities or historical behavior.",
          "Rank candidate items by usefulness or relevance.",
          "Present the top recommendation to the user."
        ],
        bullets: [
          "Recommendation is important because people often face too many options.",
          "It helps AI personalize digital experiences.",
          "A strong recommendation system can make a product feel intelligent and helpful."
        ],
        story:
          "At the Hall of Suggestions, the player discovers that smart systems can guide people toward the most relevant next choice."
      },
      {
        id: "explainable-ai",
        order: 7,
        x: 810,
        y: 611,
        title: "Explainable AI",
        topic: "Open Problems",
        bodyIntro: [
          "Explainable AI asks a difficult question: can AI systems show humans why they made a decision? Many modern models are powerful, but their internal reasoning is often hard to interpret. This creates a major challenge in trust, responsibility, and safety.",
          "If an AI rejects a loan, predicts a disease, flags a person as risky, or recommends a treatment, people may want a clear explanation. Open problems appear because explanations can be incomplete, misleading, overly simple, or too technical for normal users."
        ],
        project: "Loan Approval Explanation Tool",
        searchTerms: [
          "explainable AI examples",
          "interpretable machine learning",
          "AI decision explanation system"
        ],
        code: `decision = "loan rejected"
reason = ["low income", "high debt"]

print(decision, reason)`,
        steps: [
          "Train or use an AI model for a decision task.",
          "Analyze which features influenced the output.",
          "Generate a human-readable explanation.",
          "Check if the explanation is faithful to the real model behavior.",
          "Improve transparency without losing too much performance."
        ],
        bullets: [
          "Explainability matters in medicine, law, hiring, finance, and education.",
          "It remains open because a powerful model is not always an understandable model.",
          "The challenge is to balance performance, trust, clarity, and truthfulness."
        ],
        story:
          "The player enters the Mirror of Reasons, where every decision must explain itself before the gate will open."
      },
      {
        id: "agi",
        order: 8,
        x: 927,
        y: 408,
        title: "Artificial General Intelligence",
        topic: "Open Problems",
        bodyIntro: [
          "Artificial General Intelligence, or AGI, refers to the idea of a machine that can perform many kinds of intellectual tasks across many domains, not just one narrow task. Today's AI can be impressive, but most systems are still specialized.",
          "AGI is an open problem because it is not enough to be good at one benchmark, one game, one app, or one domain. A truly general system would need broad reasoning, transfer learning, adaptability, memory, robustness, and reliable goal-directed behavior across many environments."
        ],
        project: "Generalist Household Assistant Concept",
        searchTerms: [
          "artificial general intelligence",
          "AGI research questions",
          "general purpose AI system"
        ],
        code: `tasks = ["translate", "plan trip", "explain image", "learn new rule"]
goal = "handle many different tasks well"

print(goal)`,
        steps: [
          "Define what counts as broad intelligence rather than narrow success.",
          "Test whether knowledge transfers across very different tasks.",
          "Measure adaptability to new situations without retraining from scratch.",
          "Study memory, reasoning, learning, and long-horizon behavior together.",
          "Check whether the system remains reliable across many domains."
        ],
        bullets: [
          "AGI is open because intelligence is broader than benchmark performance.",
          "Researchers still debate how to define and measure general intelligence properly.",
          "It raises scientific, technical, ethical, and social questions all at once."
        ],
        story:
          "In the Chamber of General Minds, the player faces the question of whether one machine can truly learn to think across many worlds."
      },
      {
        id: "safety-alignment",
        order: 9,
        x: 1040,
        y: 195,
        title: "AI Safety and Alignment",
        topic: "Open Problems",
        bodyIntro: [
          "AI safety and alignment deal with a crucial open problem: how do we make sure powerful AI systems behave in ways that are beneficial, controllable, and consistent with human values? A system can be capable and still be unsafe if it optimizes the wrong objective.",
          "This problem becomes more serious as systems gain more autonomy, more access to tools, and more influence over decisions. Alignment is not just about blocking dangerous outputs; it is about making the system pursue the right goals in the right way."
        ],
        project: "Aligned AI Assistant with Guardrails",
        searchTerms: [
          "AI safety alignment",
          "alignment problem AI",
          "safe autonomous agent"
        ],
        code: `goal = "help user safely"
forbidden_action = "harmful advice"

print("Aligned goal:", goal)
print("Blocked:", forbidden_action)`,
        steps: [
          "Define the desired behavior and boundaries clearly.",
          "Add safety constraints, monitoring, and evaluation.",
          "Test how the system behaves under difficult or adversarial prompts.",
          "Check if the system follows human intent rather than only raw optimization.",
          "Improve control, oversight, and robustness continuously."
        ],
        bullets: [
          "Safety and alignment are central as AI systems become more powerful and more autonomous.",
          "The open problem is not only technical, but also philosophical and social.",
          "A safe system must remain helpful even in complex or unexpected situations."
        ],
        story:
          "The player reaches the Guardian Ring, where every powerful system must prove it can help without causing harm."
      },
      {
        id: "bias-fairness",
        order: 10,
        x: 1218,
        y: 200,
        title: "Bias and Fairness",
        topic: "Open Problems",
        bodyIntro: [
          "Bias and fairness are major open problems in AI because models often learn from human-generated data, and that data may already contain unfair patterns. If the training data reflects social inequality, stereotypes, or hidden imbalance, the model may reproduce or even amplify them.",
          "This matters in hiring, lending, policing, medicine, education, and many other domains where AI decisions affect real people. Fairness is hard because there is no single simple definition that works for every situation."
        ],
        project: "Fair Hiring AI Audit",
        searchTerms: [
          "bias and fairness AI",
          "fair machine learning",
          "AI discrimination examples"
        ],
        code: `candidate_scores = [90, 88, 91]
rule = "evaluate only relevant qualifications"

print("Fairness rule:", rule)`,
        steps: [
          "Inspect the dataset for imbalance or missing groups.",
          "Measure performance across different populations.",
          "Check whether the model treats similar cases consistently.",
          "Reduce bias through data, features, model design, or evaluation changes.",
          "Monitor fairness over time after deployment."
        ],
        bullets: [
          "Fairness remains open because technical metrics and social values do not always align easily.",
          "A model can look accurate overall while still harming specific groups.",
          "Responsible AI requires both measurement and ethical judgment."
        ],
        story:
          "At the Tower of Justice, the player learns that an intelligent system is not truly good if it is unfair."
      },
      {
        id: "hallucinations",
        order: 11,
        x: 1350,
        y: 350,
        title: "Hallucinations",
        topic: "Open Problems",
        bodyIntro: [
          "Hallucinations happen when an AI system generates false, invented, or unsupported information while sounding confident. This is especially important in language models, but similar issues can appear in image generation, retrieval systems, and autonomous agents.",
          "The open problem is difficult because a model may produce fluent and convincing answers even when it lacks real evidence. In sensitive contexts such as education, law, medicine, or programming, hallucinations can be dangerous."
        ],
        project: "Fact-Checking Assistant",
        searchTerms: [
          "AI hallucinations",
          "reducing hallucinations in language models",
          "fact checking LLM output"
        ],
        code: `answer = "Invented fact"
source_found = False

if not source_found:
    print("Need verification")`,
        steps: [
          "Generate an answer from the model.",
          "Check whether the answer is grounded in reliable evidence.",
          "Compare the output to trusted documents or retrieval sources.",
          "Flag unsupported statements and reduce overconfidence.",
          "Improve the system through grounding, retrieval, or verification layers."
        ],
        bullets: [
          "Hallucinations are dangerous because confident errors can look trustworthy.",
          "They remain open because fluent language is not the same as factual certainty.",
          "Reducing hallucinations is essential for reliable assistants and agents."
        ],
        story:
          "In the Mist of False Answers, the player sees that a convincing voice is not always a truthful one."
      },
      {
        id: "privacy",
        order: 12,
        x: 1353,
        y: 589,
        title: "Privacy",
        topic: "Open Problems",
        bodyIntro: [
          "Privacy is an open problem in AI because powerful systems often need data, and that data may include sensitive personal information. The more capable the model, the more important it becomes to protect what people did not agree to expose.",
          "Privacy challenges appear in medical data, school records, financial systems, surveillance, conversation logs, and user behavior. AI developers must ask how to train, evaluate, and deploy systems without leaking private details or learning harmful personal patterns."
        ],
        project: "Private Medical AI System",
        searchTerms: [
          "AI privacy problems",
          "privacy preserving machine learning",
          "federated learning differential privacy"
        ],
        code: `patient_name = "hidden"
model_input = "anonymized medical record"

print("Protected input:", model_input)`,
        steps: [
          "Identify what data is sensitive and why.",
          "Reduce exposure through anonymization, encryption, or access control.",
          "Use privacy-preserving methods such as federated learning or differential privacy.",
          "Test whether the model leaks information unintentionally.",
          "Balance utility with strong user protection."
        ],
        bullets: [
          "Privacy is crucial because AI systems often depend on data from real people.",
          "The problem remains open because better performance often pushes teams to use more data.",
          "A trustworthy AI future depends on strong privacy design from the start."
        ],
        story:
          "At the Final Vault, the player discovers that intelligence without privacy can easily become intrusion."
      }
    ]
  },
  levelGlobalLocal: {
    width: 1759,
    height: 894,
    start: { x: 41, y: 611 },
    home: { x: 1688, y: 510 },
    flags: [
      {
        id: "global-dimension",
        order: 1,
        x: 537,
        y: 281,
        title: "Global Dimension",
        topic: "AI Ecosystem",
        media: {
          kind: "image",
          src: "assets/ai-diffusion-report.png",
          alt: "AI Diffusion Report world map"
        },
        bodyIntro: [
          "The global dimension of Artificial Intelligence shows that AI is not only a local subject studied in one classroom or one city. It is a worldwide field shaped by international research, global collaboration, shared datasets, open-source tools, and fast-moving communities of experts.",
          "AI develops through a combination of universities, research labs, international conferences, organizations, and practical applications in real industries. This means that AI is both an academic discipline and a global technological force."
        ],
        project: "Global AI Ecosystem Map",
        searchTerms: [
          "AI research labs worldwide",
          "top AI conferences global",
          "open source AI communities"
        ],
        code: `global_ai = {
  "research": ["universities", "research labs", "international conferences", "open-source communities"],
  "organizations": ["OpenAI", "Google DeepMind", "Microsoft Research", "Meta AI", "IBM Research", "Stanford AI Lab", "MIT CSAIL"],
  "applications": ["healthcare", "education", "finance", "transportation", "cybersecurity", "robotics", "business", "software development"]
}

print(global_ai)`,
        steps: [
          "Study how research is produced in universities and labs across the world.",
          "Observe how conferences spread new ideas and connect communities.",
          "Follow major organizations that invest in AI research and engineering.",
          "Look at how AI is applied in real sectors such as healthcare, finance, and robotics.",
          "Understand that AI grows through international cooperation, competition, and shared tools."
        ],
        bullets: [
          "Research includes universities, research labs, international conferences, and open-source communities.",
          "Important organizations include OpenAI, Google DeepMind, Microsoft Research, Meta AI, IBM Research, Stanford AI Lab, and MIT CSAIL.",
          "Applications of AI now appear in healthcare, education, finance, transportation, cybersecurity, robotics, business, and software development."
        ],
        story:
          "At the World Circle, the player sees AI as a global network of ideas, institutions, and applications that cross borders."
      },
      {
        id: "local-dimension-uvt",
        order: 2,
        x: 1096,
        y: 548,
        title: "Local Dimension @ UVT",
        topic: "Local Connection",
        media: {
          kind: "image",
          src: "assets/uvt_gate.png",
          alt: "UVT Gate illustration"
        },
        bodyIntro: [
          "The local dimension shows how AI is connected to a concrete academic environment such as UVT. Even though AI is global, students experience it locally through courses, projects, labs, research directions, and collaboration with industry.",
          "At UVT, AI can be connected to a larger Computer Science foundation: programming, algorithms, databases, distributed systems, software engineering, cloud technologies, and intelligent systems. This makes AI feel real, reachable, and relevant for student development."
        ],
        project: "UVT AI Learning Path",
        searchTerms: [
          "UVT AI courses",
          "student machine learning projects",
          "Timisoara AI industry"
        ],
        code: `uvt_connection = {
  "courses": ["programming", "algorithms", "databases", "AI", "machine learning", "data mining", "distributed systems", "software engineering"],
  "projects": ["Python", "ML", "chatbots", "computer vision", "recommendation systems"],
  "directions": ["AI", "distributed computing", "intelligent systems", "automated reasoning", "cloud technologies"],
  "industry": ["local IT industry in Timisoara", "applied AI projects"]
}

print(uvt_connection)`,
        steps: [
          "Connect AI to the courses that build the technical foundation for intelligent systems.",
          "Use student projects in Python, ML, chatbots, computer vision, and recommendation systems to gain practice.",
          "Explore research and study directions such as AI, distributed computing, intelligent systems, automated reasoning, and cloud technologies.",
          "Observe how the local IT industry in Timisoara can connect academic skills to applied AI work.",
          "Build a path where local education becomes part of the global AI ecosystem."
        ],
        bullets: [
          "Connected through courses in programming, algorithms, databases, AI, machine learning, data mining, distributed systems, software engineering.",
          "Student projects may include Python, ML, chatbots, computer vision, and recommendation systems.",
          "Important directions include AI, distributed computing, intelligent systems, automated reasoning, cloud technologies, and the local IT industry in Timisoara."
        ],
        story:
          "At the UVT Gate, the player realizes that global AI becomes meaningful when it connects to real courses, projects, and opportunities close to home."
      }
    ]
  },
  levels: [
    {
      id: "start",
      order: 0,
      title: "AI Start",
      topic: "Overview",
      x: 248,
      y: 148,
      subtitle: "Intrarea in harta AI si ideea de sistem complet.",
      description:
        "Din Flag 0 poti folosi Travel ca sa intri in Level 0, unde explicam de ce AI face parte din Computer Science.",
      points: [
        "Travel apare in dreapta sus direct pe mapa.",
        "Personajul merge pe traseu pana la Flag 0.",
        "Dupa sosire apare Show si se deschide popup-ul explicativ."
      ]
    },
    {
      id: "data",
      order: 1,
      title: "Data Signals",
      topic: "Level 1 Entry",
      x: 628,
      y: 198,
      subtitle: "Intrarea in scena cu Machine Learning si conceptele de baza AI.",
      description:
        "Din Level 1 poti intra in The Pattern Forest, unde fiecare flag deschide o lectie noua cu text, cod, video sau ilustratii.",
      points: [
        "Travel apare in dreapta sus cand ajungi la nivelul 1.",
        "Personajul porneste din stanga, din punctul Home initial, si merge pe traseul corect.",
        "In scena raman 8 flaguri de lectie, iar flagul 9 este doar pentru intoarcere la mapa."
      ]
    },
    {
      id: "theory",
      order: 2,
      title: "Theory Core",
      topic: "AI Foundations",
      x: 1090,
      y: 199,
      subtitle: "Partea matematica si logica din spatele sistemelor inteligente.",
      description:
        "Din Level 2 intri in The Theory Trail, unde vezi fundatiile AI: logica, probabilitati, complexitate, decizie si teorie a invatarii.",
      points: [
        "Logic and reasoning pentru reguli, inferenta si concluzii valide.",
        "Probability and statistics pentru incertitudine, estimare si incredere.",
        "Algorithms, decision theory si learning theory pentru cum gandesc si generalizeaza modelele."
      ]
    },
    {
      id: "experiment",
      order: 3,
      title: "Experiment Lab",
      topic: "Evaluation",
      x: 1512,
      y: 350,
      subtitle: "Cum testezi, compari si intelegi rezultatele unui sistem AI.",
      description:
        "Din Level 3 intri in The Experiment Route, unde inveti despre datasets, split-uri, simulare, metrici si analiza erorilor.",
      points: [
        "Datasets and benchmarks pentru experimente corecte si comparabile.",
        "Train/test split si model comparison pentru evaluare onesta.",
        "Accuracy, precision, recall, F1 si error analysis pentru intelegerea rezultatelor."
      ]
    },
    {
      id: "design",
      order: 4,
      title: "Design Systems",
      topic: "AI Product Design",
      x: 1040,
      y: 446,
      subtitle: "Cum transformi capabilitatea AI in produse clare, sigure si utile.",
      description:
        "Din Level 4 intri in The Design Path, unde vezi cum se proiecteaza asistenti, recomandari, unelte medicale, agenti si sisteme centrate pe oameni.",
      points: [
        "Chatbots, recommendation systems si decision-support pentru interfete utile.",
        "Medical AI tools, autonomous agents si robot control pentru contexte sensibile.",
        "Human-centered AI ca principiu de baza pentru incredere si siguranta."
      ]
    },
    {
      id: "connections",
      order: 5,
      title: "Connections",
      topic: "Computer Science Links",
      x: 756,
      y: 449,
      subtitle: "Cum se conecteaza AI cu alte domenii din Computer Science.",
      description:
        "Din Level 5 intri in The Connection Network, unde vezi legaturile dintre AI si algoritmi, baze de date, software engineering, cloud, securitate si teorie.",
      points: [
        "Algorithms, Theory of Computation si Data Science pentru fundatii tehnice.",
        "Software Engineering, Databases si Cloud pentru sisteme reale si scalabile.",
        "HCI si Cybersecurity pentru produse utile si sigure."
      ]
    },
    {
      id: "museum-hub",
      order: 6,
      title: "Museum Hub",
      topic: "Museums and Venues",
      x: 364,
      y: 534,
      subtitle: "Un nivel-hub cu doua intrari separate: muzeu si zona de conferinte/carti.",
      description:
        "Din Level 6 intri intr-o scena speciala fara flaguri. Portalul de la muzeu duce intr-un nivel separat, iar doamna din partea de jos duce intr-o alta scena despre conferinte si carti importante.",
      points: [
        "Portalul de muzeu devine intrarea spre ramura istorica din interiorul muzeului.",
        "Doamna de jos deschide ramura de venues pentru conferinte si carti fundamentale.",
        "Acesta este primul hub mai liber, fara traseu clasic cu flaguri."
      ]
    },
    {
      id: "important-problems",
      order: 7,
      title: "Important Problems",
      topic: "Open Questions",
      x: 852,
      y: 690,
      subtitle: "Problemele mari pe care AI le rezolva deja si intrebarile mari care au ramas deschise.",
      description:
        "Din Level 7 intri in The Problem Route, unde parcurgi mai intai problemele clasice si importante din AI, apoi marile probleme deschise ale domeniului modern.",
      points: [
        "Classification, prediction, language understanding, image recognition, planning si recommendation.",
        "Explainable AI, AGI, alignment, fairness, hallucinations si privacy.",
        "Un traseu care leaga aplicatiile AI de cele mai dificile intrebari ramase deschise."
      ]
    },
    {
      id: "frontier",
      order: 8,
      title: "Global and Local Dimension",
      topic: "UVT and the AI Ecosystem",
      x: 1330,
      y: 687,
      subtitle: "Cum se leaga AI-ul global de universitati, laboratoare, organizatii si de dimensiunea locala @ UVT.",
      description:
        "Din Level 8 intri intr-un traseu scurt cu doua puncte: unul despre ecosistemul global al AI, iar altul despre legatura locala cu UVT, proiecte studentesti si industria din Timisoara.",
      points: [
        "Research, organizations si applications care definesc dimensiunea globala a AI.",
        "Courses, projects, research directions si industrie locala pentru dimensiunea locala @ UVT.",
        "Un nivel scurt care leaga AI-ul mondial de contextul educational si profesional apropiat."
      ]
    }
  ]
};
