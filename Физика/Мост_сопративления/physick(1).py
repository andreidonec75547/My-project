import matplotlib.pyplot as plt

R = [0.7, 1.3, 1.3, 2.6, 5.2]
d = [1, 0.7, 0.7, 0.5, 0.35]

d2 = []
i = -1
while i < len(R) -1:
    i += 1
    n = (1 / ((d[i] / 1000) ** 2))
    d2.append(n)

dl_d = d2[4] - d2[0]
dl_R = R[4] - R[0]

p = (3.14 / (4 * (0.5 / 1000))) * (dl_R / dl_d)
bp = 0.0053 / 2.6
dl_p = bp * p
print(dl_p) #2.0104980276134117e-06 мкОм*м

plt.plot(R, d2, marker='o', markerfacecolor='red')
plt.grid(True, alpha=0.5)
plt.show()
