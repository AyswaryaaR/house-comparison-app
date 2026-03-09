print("Enjoy the new beginning!!!")

print("----------------------------------------------------------------")
#n = int(input())
n = 24
if n % 2 == 1:
    print("Weird")
else:
    if 2 <= n <= 5:
        print("Not weird")
    elif 6 <= n <= 20:
        print("Weird")
    else:
        print("Not weird")
print("----------------------------------------------------------------")

def is_leap(year):
    leap = False
    if year%400 == 0:
        leap = True
    elif year%100 == 0:
        leap = False
    elif year%4 == 0:
        leap = True
    return leap
print(is_leap(2000))