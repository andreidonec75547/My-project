task_list = [
    'Помыть посуду',
    'Умыться',
    'Создать код на python для списка дел',
    'Поучиться',
    'Приготовить покушать',
    'Научка',
    'Что-то своё(запись идей и их реализация)',
    'Почитать книгу'
]

list_of_completed_tasks = [
    'Помыть посуду',
    'Умыться',
    'Создать код на python для списка дел'
]

the_list_if_there_is_time = [
    'Постирать веши'
]

n = 0

while n < len(list_of_completed_tasks):
    n += 1
    for tl in task_list:
        for ls in list_of_completed_tasks:
            if tl == ls:
                task_list.remove(tl)
                
k = 0

while k < len(list_of_completed_tasks):
    k += 1
    for tlitit in the_list_if_there_is_time:
        for ls in list_of_completed_tasks:
            if tlitit == ls:
                the_list_if_there_is_time.remove(tlitit)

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
