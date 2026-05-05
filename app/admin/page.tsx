"use client"

import { useState } from "react"
import Link from "next/link"
import { Package, ShoppingCart, Users, TrendingUp, LogOut, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const chartData = [
  { month: "Jan", sales: 4000, orders: 40 },
  { month: "Fév", sales: 3000, orders: 30 },
  { month: "Mar", sales: 2000, orders: 22 },
  { month: "Avr", sales: 2780, orders: 39 },
  { month: "Mai", sales: 1890, orders: 48 },
  { month: "Juin", sales: 2390, orders: 38 },
]

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<"dashboard" | "products" | "orders" | "users">("dashboard")

  const stats = [
    { label: "Total Ventes", value: "18.5M FC", icon: TrendingUp, color: "text-green-600" },
    { label: "Commandes", value: "127", icon: ShoppingCart, color: "text-blue-600" },
    { label: "Produits", value: "45", icon: Package, color: "text-purple-600" },
    { label: "Clients", value: "89", icon: Users, color: "text-orange-600" },
  ]

  const recentOrders = [
    { id: "#SE-001", customer: "Jean Dupont", amount: "250K FC", status: "pending", date: "2024-01-15" },
    { id: "#SE-002", customer: "Marie Martin", amount: "180K FC", status: "shipped", date: "2024-01-14" },
    { id: "#SE-003", customer: "Paul Laurent", amount: "425K FC", status: "delivered", date: "2024-01-13" },
    { id: "#SE-004", customer: "Sophie Bernard", amount: "95K FC", status: "pending", date: "2024-01-12" },
  ]

  const products = [
    { id: "1", name: "Câble Électrique 2.5mm", sku: "CABLE-2.5", stock: 150, price: "25K FC", status: "active" },
    { id: "2", name: "Disjoncteur 32A", sku: "DISJ-32A", stock: 45, price: "45K FC", status: "active" },
    { id: "3", name: "Prise Murale 3P", sku: "PRISE-3P", stock: 8, price: "12K FC", status: "low-stock" },
    { id: "4", name: "Interrupteur Simple", sku: "INT-SIMPLE", stock: 0, price: "5K FC", status: "out-of-stock" },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-primary text-primary-foreground transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 flex items-center justify-between">
          {isSidebarOpen && <h1 className="font-bold text-lg">Smart Electro</h1>}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-primary-foreground/10 rounded"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              activeTab === "dashboard" ? "bg-accent text-accent-foreground" : "hover:bg-primary-foreground/10"
            }`}
          >
            <TrendingUp size={20} />
            {isSidebarOpen && <span>Tableau de bord</span>}
          </button>

          <button
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              activeTab === "products" ? "bg-accent text-accent-foreground" : "hover:bg-primary-foreground/10"
            }`}
          >
            <Package size={20} />
            {isSidebarOpen && <span>Produits</span>}
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              activeTab === "orders" ? "bg-accent text-accent-foreground" : "hover:bg-primary-foreground/10"
            }`}
          >
            <ShoppingCart size={20} />
            {isSidebarOpen && <span>Commandes</span>}
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              activeTab === "users" ? "bg-accent text-accent-foreground" : "hover:bg-primary-foreground/10"
            }`}
          >
            <Users size={20} />
            {isSidebarOpen && <span>Clients</span>}
          </button>
        </nav>

        <div className="p-4 border-t border-primary-foreground/20">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary-foreground/10 transition">
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm">Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Tableau de bord</h2>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div key={index} className="bg-card border border-border rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        </div>
                        <Icon size={32} className={`${stat.color} opacity-20`} />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Sales Chart */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-bold text-foreground mb-4">Ventes mensuelles</h3>
                  <div className="flex items-end justify-between h-64 gap-2">
                    {chartData.map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-blue-400 rounded-t" style={{ height: `${(item.sales / 4000) * 100}%` }}></div>
                        <span className="text-xs text-muted-foreground">{item.month}</span>
                        <span className="text-xs font-semibold text-foreground">{item.sales / 1000}K</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orders Chart */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-bold text-foreground mb-4">Commandes par mois</h3>
                  <div className="flex items-end justify-between h-64 gap-2">
                    {chartData.map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-orange-400 rounded-t" style={{ height: `${(item.orders / 48) * 100}%` }}></div>
                        <span className="text-xs text-muted-foreground">{item.month}</span>
                        <span className="text-xs font-semibold text-foreground">{item.orders}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-foreground mb-4">Commandes récentes</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr className="text-muted-foreground">
                        <th className="text-left py-3 px-4">Commande</th>
                        <th className="text-left py-3 px-4">Client</th>
                        <th className="text-left py-3 px-4">Montant</th>
                        <th className="text-left py-3 px-4">Statut</th>
                        <th className="text-left py-3 px-4">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-muted">
                          <td className="py-3 px-4 font-semibold">{order.id}</td>
                          <td className="py-3 px-4">{order.customer}</td>
                          <td className="py-3 px-4">{order.amount}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                order.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : order.status === "shipped"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-green-100 text-green-800"
                              }`}
                            >
                              {order.status === "pending"
                                ? "En attente"
                                : order.status === "shipped"
                                  ? "Expédié"
                                  : "Livré"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-foreground">Gestion des produits</h2>
                <Link href="/admin/products/new">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Ajouter un produit</Button>
                </Link>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr className="text-muted-foreground">
                        <th className="text-left py-3 px-4">Nom</th>
                        <th className="text-left py-3 px-4">SKU</th>
                        <th className="text-left py-3 px-4">Stock</th>
                        <th className="text-left py-3 px-4">Prix</th>
                        <th className="text-left py-3 px-4">Statut</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-b border-border hover:bg-muted">
                          <td className="py-3 px-4 font-semibold">{product.name}</td>
                          <td className="py-3 px-4">{product.sku}</td>
                          <td className="py-3 px-4">{product.stock}</td>
                          <td className="py-3 px-4">{product.price}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                product.status === "active"
                                  ? "bg-green-100 text-green-800"
                                  : product.status === "low-stock"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                              }`}
                            >
                              {product.status === "active"
                                ? "Actif"
                                : product.status === "low-stock"
                                  ? "Stock faible"
                                  : "Rupture"}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-accent hover:text-accent/80 transition text-sm">Éditer</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Gestion des commandes</h2>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr className="text-muted-foreground">
                        <th className="text-left py-3 px-4">Commande</th>
                        <th className="text-left py-3 px-4">Client</th>
                        <th className="text-left py-3 px-4">Montant</th>
                        <th className="text-left py-3 px-4">Statut</th>
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-muted">
                          <td className="py-3 px-4 font-semibold">{order.id}</td>
                          <td className="py-3 px-4">{order.customer}</td>
                          <td className="py-3 px-4">{order.amount}</td>
                          <td className="py-3 px-4">
                            <select
                              defaultValue={order.status}
                              className="px-3 py-1 rounded border border-border text-xs bg-background"
                            >
                              <option value="pending">En attente</option>
                              <option value="shipped">Expédié</option>
                              <option value="delivered">Livré</option>
                              <option value="cancelled">Annulé</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                          <td className="py-3 px-4">
                            <button className="text-accent hover:text-accent/80 transition text-sm">Détails</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Gestion des clients</h2>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="space-y-4">
                  {["Jean Dupont", "Marie Martin", "Paul Laurent", "Sophie Bernard"].map((name, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <p className="font-semibold">{name}</p>
                        <p className="text-sm text-muted-foreground">Client depuis 2024</p>
                      </div>
                      <button className="text-accent hover:text-accent/80 transition text-sm">Voir profil</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
