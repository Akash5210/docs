import copy

info = {
    "name": "akash kumar",
    "subjects": ["Maths", "Python", "Javascript"],
    "topics": ("dict", "set"),
    "age": 35,
    "is_adult": True,
    12.99: 94.8
}

print(info)
print(info["topics"], info["is_adult"])
print(info[12.99])
# print(info["surname"])     # will through an error
info["gender"] = "Male"
print(info)


# Nested Dictionary
student = {
    "name": "akash",
    "score": {
        "chem": 98,
        "phy": 97,
        "math": 92,
    }
}
shallowCpyStudent = student.copy()    #shallow copy
deepCpyStudent = copy.deepcopy(shallowCpyStudent)

print(f'Nested dictinory {student}')
print(student["score"]["phy"])

print(f'Shallow copy of dictionary/object:- {shallowCpyStudent}')
print(f'Deep copy of dictionary/object:- {deepCpyStudent}')

# -------Type casting from dictionary to array or vice versa

student2 = {
    "name": "vikash",
    "score": {
        "chem": 98,
        "phy": 97,
        "math": 92,
    }
}

print(student2.keys())
print(student2.values())
print(list(student2.values()))          # type-casting
print(len(list(student2.values())))

print(student2.items())
print(list(student2.items()))

print(student2["score"])            # may return error if student2 not exist
print(student2.get("score"))        # no error if student2

