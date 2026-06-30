age = int(input("Age: "))

if(age < 18 and age > 10):
    print("You are not eligible for driving license")
elif(age >= 18 and age < 45):
    print("You are eligible for driving license")
else:
    print("please provide valid age")


# printing string in reverse order
str = 'akash'
print(str[::-1])   