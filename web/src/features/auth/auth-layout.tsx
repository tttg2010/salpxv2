/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
  salpxVariant?: 'sign-in' | 'sign-up'
}

export function AuthLayout({ children, salpxVariant }: AuthLayoutProps) {
  if (salpxVariant) {
    return (
      <SalpxAuthLayout salpxVariant={salpxVariant}>{children}</SalpxAuthLayout>
    )
  }

  return <DefaultAuthLayout>{children}</DefaultAuthLayout>
}

function SalpxAuthLayout({ children, salpxVariant }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const registering = salpxVariant === 'sign-up'
  const features = registering
    ? [
        ['OpenAI', t('Compatible endpoints')],
        ['Claude', t('Protocol routing')],
        ['Gemini', t('Unified gateway')],
      ]
    : [
        [t('Wallet'), t('Balance and top-ups')],
        [t('API Key'), t('Key management')],
        ['Logs', t('Request logs')],
      ]

  return (
    <div className='min-h-svh bg-[#080f1c] bg-[radial-gradient(ellipse_at_8%_4%,#0c3244,transparent_39%),radial-gradient(ellipse_at_80%_35%,#15183b,transparent_65%)] text-[#f5f7ff] [color-scheme:dark] [--accent-foreground:#f5f7ff] [--accent:#223654] [--background:#0c1424] [--border:#536685] [--destructive:#ff9eab] [--foreground:#f5f7ff] [--input:#536685] [--muted-foreground:#a7b3cb] [--muted:#172340] [--primary-foreground:#081321] [--primary:#78c9ff] [--ring:#69d4ff] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#69d4ff]'>
      <header className='border-b border-[#253348] bg-[#0a1421e8]'>
        <nav
          aria-label={t('Main navigation')}
          className='mx-auto flex min-h-16 max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-1 px-[22px] py-2.5 text-sm text-[#c7d3e8] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a:hover]:text-white'
        >
          <a
            href='/'
            className='gap-2 text-base font-bold whitespace-nowrap text-[#f5f7ff]'
          >
            <span aria-hidden='true' className='text-[#62dfff]'>
              ◈
            </span>{' '}
            SalpX.com
          </a>
          <a href='/'>{t('Home')}</a>
          <Link to='/dashboard'>{t('Console')}</Link>
          <a href='/pricing'>{t('Model Marketplace')}</a>
          <a href='/status'>{t('Status')}</a>
          <div className='ms-auto flex items-center gap-3'>
            <Link to='/sign-in' aria-current={registering ? undefined : 'page'}>
              {t('Sign in')}
            </Link>
            {!status?.self_use_mode_enabled &&
              status?.register_enabled !== false && (
                <Link
                  to='/sign-up'
                  aria-current={registering ? 'page' : undefined}
                  className='rounded-[10px] border border-[#5b8fe4] bg-linear-to-r from-[#3055db] to-[#006b9f] px-4 font-bold text-white'
                >
                  {t('Sign up')}
                </Link>
              )}
          </div>
        </nav>
      </header>
      <main className='mx-auto grid max-w-[1240px] items-start gap-[38px] px-[22px] pt-[50px] pb-[72px] min-[821px]:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]'>
        <section>
          <p className='inline-flex items-center gap-2 rounded-full border border-[#2a354d] bg-[#142038] px-3 py-1.5 font-mono text-xs text-[#c7d2e5]'>
            <span
              aria-hidden='true'
              className='size-2 rounded-full bg-[#62dfff]'
            />
            {registering ? 'OVERSEAS API ACCESS' : 'SECURE CONSOLE ACCESS'}
          </p>
          <h1 className='my-5 text-[clamp(30px,5vw,53px)] leading-[1.1] font-bold tracking-[-0.034em]'>
            {registering
              ? t('Create your SalpX account')
              : t('Sign in to SalpX')}
            <span className='block bg-linear-to-r from-[#7fbfff] via-[#a68aff] to-[#5bc4ff] bg-clip-text text-transparent forced-colors:text-[CanvasText]'>
              {registering
                ? t('Connect to global model APIs')
                : t('Continue to global models')}
            </span>
          </h1>
          <p className='text-muted-foreground max-w-[62ch] text-base'>
            {registering
              ? t(
                  'Manage models, balance, and API keys from one gateway, and view billing and usage in the console.'
                )
              : t(
                  'Open the console to view your balance, create API keys, and manage request logs and model groups.'
                )}
          </p>
          <ul className='mt-6 mb-[18px] grid gap-2.5 min-[431px]:grid-cols-3'>
            {features.map(([label, detail]) => (
              <li
                key={label}
                className='rounded-xl border border-[#2a354d] bg-linear-to-br from-[#131e32] to-[#10192b] p-[13px]'
              >
                <strong className='block font-mono text-[15px]'>{label}</strong>
                <span className='text-muted-foreground mt-1 block text-sm'>
                  {detail}
                </span>
              </li>
            ))}
          </ul>
          <aside className='rounded-xl border border-[#2a354d] bg-linear-to-br from-[#131e32] to-[#10192b] p-[18px] text-sm leading-relaxed text-[#c7d3e8]'>
            {registering && (
              <strong className='mb-1 block text-white'>
                {t('Service availability notice')}
              </strong>
            )}
            {t(
              'This service is intended for users outside mainland China. Confirm that it is available to you and follow applicable local laws.'
            )}
          </aside>
        </section>
        <section
          aria-labelledby='salpx-auth-title'
          className='min-w-0 rounded-xl border border-[#3a5685] bg-linear-to-br from-[#152748] to-[#111934] p-[18px] min-[431px]:p-[26px] [&_button[type=submit]]:min-h-11 [&_button[type=submit]]:bg-linear-to-r [&_button[type=submit]]:from-[#3055db] [&_button[type=submit]]:to-[#006b9f] [&_button[type=submit]]:text-white [&_input:not([type=checkbox])]:min-h-[46px]'
        >
          <span
            aria-hidden='true'
            className='mb-2 inline-block rounded-full border border-[#2a354d] bg-[#142038] px-3 py-1.5 font-mono text-xs text-[#c7d2e5]'
          >
            {registering ? 'SIGN UP' : 'SIGN IN'}
          </span>
          {children}
        </section>
      </main>
    </div>
  )
}

function DefaultAuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative grid h-svh max-w-none'>
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-opacity hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='container flex items-center pt-16 sm:pt-0'>
        <div className='mx-auto flex w-full flex-col justify-center space-y-2 px-4 py-8 sm:w-[480px] sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
