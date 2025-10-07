import numpy as np
import matplotlib.pyplot as plt

x = [3.2, 3.2, 2.5, 1.9, 1, 0, 0.9, 1, 1.3, 1.6, 1.9]

y = [36.1, 28.88, 21.66, 14.44, 7.22, 0, 7.22, 14.44, 21.66, 28.88, 36.1]

m, b = np.polyfit(x, y, 1)

y_m = []
for x1 in x:
    l = x1*m + b
    y_m.append(l)

k = np.float64(y_m)

plt.scatter(x, y, color='blue', s=20, label='Эксперимент', zorder=5)
plt.xlabel('sin(a)/sin(f-a)')
plt.ylabel('Iн*K, мкТл')
plt.title('Корреляционная зависимость угла отклонения магнитной стрелки от величины тока катушки Гемгольца')
plt.grid(True, alpha=0.3)
plt.legend()
plt.plot(x, k)
plt.show()
