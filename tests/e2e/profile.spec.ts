import { expect, test } from '@playwright/test'
import { login, requireTestUser } from './helpers'

test('perfil: editar o nome e vê-lo no cabeçalho', async ({ page }) => {
  requireTestUser()
  const pageErrors: string[] = []
  page.on('pageerror', (e) => pageErrors.push(e.message))
  await login(page)

  await page.getByRole('link', { name: /^Meu perfil/ }).click()
  await expect(page.getByRole('heading', { name: 'Meu perfil' })).toBeVisible()
  await expect(page.getByLabel('E-mail')).toHaveAttribute('readonly', '')

  await page.getByLabel('Nome').fill('  Teste   E2E  ')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('status')).toContainText('Nome salvo.')
  await expect(page.getByLabel('Nome')).toHaveValue('Teste E2E')
  await expect(page.getByRole('banner').getByRole('link', { name: /Teste E2E/ })).toBeVisible()

  // Persiste após recarregar
  await page.reload()
  await expect(page.getByRole('banner').getByRole('link', { name: /Teste E2E/ })).toBeVisible()
  expect(pageErrors).toEqual([])
})

test('cadastro exige o nome', async ({ page }) => {
  await page.goto('/criar-conta')
  await page.getByLabel('E-mail').fill('alguem@exemplo.com')
  await page.getByLabel('Senha').fill('123456')
  const submit = page.getByRole('button', { name: 'Cadastrar', exact: true })
  await expect(submit).toBeDisabled()
  await page.getByLabel('Nome').fill('Ana')
  await expect(submit).toBeEnabled()
})

// Não confirma a exclusão: apagaria o usuário de teste. A exclusão em si é validada na função delete-account.
test('perfil: diálogo de exclusão de conta exige a frase e pode ser cancelado', async ({ page }) => {
  requireTestUser()
  await login(page)
  await page.getByRole('link', { name: /^Meu perfil/ }).click()

  await page.getByRole('button', { name: 'Excluir minha conta' }).click()
  const dialog = page.getByRole('dialog', { name: 'Excluir conta permanentemente' })
  await expect(dialog).toBeVisible()

  const confirm = dialog.getByRole('button', { name: 'Excluir minha conta' })
  await expect(confirm).toBeDisabled()

  await dialog.getByLabel(/Digite EXCLUIR/).fill('excluir')
  // Conta com senha: continua bloqueado até informar a senha.
  const password = dialog.getByLabel('Sua senha')
  if (await password.isVisible()) {
    await expect(confirm).toBeDisabled()
    await password.fill('qualquer-coisa')
  }
  await expect(confirm).toBeEnabled()

  await dialog.getByRole('button', { name: 'Cancelar' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Meu perfil' })).toBeVisible()
})
