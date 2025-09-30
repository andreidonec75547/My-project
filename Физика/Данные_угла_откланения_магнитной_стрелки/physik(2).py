import matplotlib.pyplot as plt

x = [3.2, 3.2, 2.5, 1.9, 1, 0, 0.9, 1, 1.3, 1.6, 1.9]

y = [-36.1, -28.88, -21.66, -14.44, -7.22, 0, 7.22, 14.44, 21.66, 28.88, 36.1]

plt.plot(x, y, 'b-', linewidth=2, label='Линия графика (Эксперемент)')
plt.scatter(x, y, color='blue', s=20, label='Эксперимент', zorder=5)
plt.xlabel('sin(a)/sin(f-a)')
plt.ylabel('Iн*K, мкТл')
plt.title('Корреляционная зависимость угла отклонения магнитной стрелки от величины токаа катушки Гемгольца')
plt.grid(True, alpha=0.3)
plt.legend()
plt.show()
