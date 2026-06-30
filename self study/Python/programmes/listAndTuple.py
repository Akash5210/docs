# WAP for appending/inserting 3 persons in the list
# personList = []
# for x in range(3):
#     name = input()
#     personList.append(name)

# print(personList) 

# -------------------

# WAP to check if list contain Polindrome or not
isPolindrome = [1,2,3,2,1]
reversePolindrome = isPolindrome[::-1]

# option 1
# for x in range(len(isPolindrome)):
#     if( isPolindrome[x] != reversePolindrome[x] ):
#         print("not polindrome")
#         break

# option 2
# if(isPolindrome != reversePolindrome):
#     print("not polindrome")
# else:
#     print("Polindrome")

# ---------------------

# WAP for Equality check on two Lists
# arr2 = [5,9,7,8,6,21]
# arr3 = [5,9,7,8,6,21]

# print(arr2 == arr3)


# ----------------------
# WAP for count of 'A' in array and sort them
unorderedList = ["C", "D", "A", "B", "A", "M", "E", "P", "O", "N", "T",]

print(unorderedList.count("A"))
unorderedList.sort()
print(unorderedList)
