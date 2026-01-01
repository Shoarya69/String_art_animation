import json

txt_file = "/home/shoarya/Desktop/art2/src/components/user_reportNone (1).txt"
json_file = "/home/shoarya/Desktop/art2/src/components/connections.json"

# Read txt file
with open(txt_file, "r") as f:
    data = f.read()

# Convert to numbers
numbers = [int(x.strip()) for x in data.split(",") if x.strip()]

# Convert to pairs [[0,124],[2,123],...]
pairs = [[numbers[i], numbers[i + 1]] for i in range(0, len(numbers)-1)]

# Save as JSON
with open(json_file, "w") as f:
    json.dump(pairs, f)

print(f"Converted {txt_file} to {json_file} successfully!")
