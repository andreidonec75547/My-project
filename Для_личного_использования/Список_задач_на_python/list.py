task_list = [
    'Умыться',
    'Покушать'
]

list_of_completed_tasks = [
    'Встать',
    'Выпить коффе'
]

the_list_if_there_is_time = [

]

i = 0

print("Задачи:", len(task_list))
for tl in task_list:
    i += 1
    print("   ", i, tl)

print('------------------------------')
print("Если будет время:", len(the_list_if_there_is_time))
for tlitit in the_list_if_there_is_time:
    print("   ", tlitit)

print('------------------------------')
print("Выполнено:", len(list_of_completed_tasks))
for loct in list_of_completed_tasks:
    print("   ", "*", loct)
