import type { Portfolio, PortfolioFormData } from '@/types/portfolio'

const STORAGE_KEY = 'portfolio_generator_portfolios'

function generateId(): string {
  return `portfolio_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function getPortfolios(): Portfolio[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Portfolio[]
  } catch {
    return []
  }
}

export function getPortfolioById(id: string): Portfolio | null {
  return getPortfolios().find(p => p.id === id) ?? null
}

export function savePortfolio(data: PortfolioFormData): Portfolio {
  const portfolios = getPortfolios()
  const now = new Date().toISOString()
  const portfolio: Portfolio = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  }
  portfolios.push(portfolio)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolios))
  return portfolio
}

export function updatePortfolio(id: string, data: PortfolioFormData): Portfolio | null {
  const portfolios = getPortfolios()
  const index = portfolios.findIndex(p => p.id === id)
  if (index === -1) return null
  const updated: Portfolio = {
    ...data,
    id,
    createdAt: portfolios[index].createdAt,
    updatedAt: new Date().toISOString(),
  }
  portfolios[index] = updated
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolios))
  return updated
}

export function deletePortfolio(id: string): boolean {
  const portfolios = getPortfolios()
  const filtered = portfolios.filter(p => p.id !== id)
  if (filtered.length === portfolios.length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  return true
}

export function duplicatePortfolio(id: string): Portfolio | null {
  const original = getPortfolioById(id)
  if (!original) return null
  const { id: _id, createdAt: _c, updatedAt: _u, ...data } = original
  return savePortfolio({ ...data, fullName: `${data.fullName} (Copy)` })
}
