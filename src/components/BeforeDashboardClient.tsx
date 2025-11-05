// 'use client'
// import { useConfig } from '@payloadcms/ui'
// import { useEffect, useState } from 'react'
// import { useModal } from '@payloadcms/ui'
// import React from 'react'
// import { CustomPluginModal } from './CustomPluginModal.js' // If it's TypeScript

// export const BeforeDashboardClient: React.FC = () => {
//   const { openModal } = useModal()
//   const modalId = 'aioa-plugin-modal'

//   return (
//     <div
//       onClick={() => openModal(modalId)}
//       style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: '0.5rem',
//         cursor: 'pointer',
//         padding: '0.5rem 1rem',
//         borderRadius: '6px',
//         userSelect: 'none',
//         color: 'var(--theme-elevation-800)', // adapts to light/dark
//         fontSize: '0.9rem',
//       }}
//     >
//       <span>SkynetAccessibility Scanner</span>
//       <CustomPluginModal />
//       <style jsx>{`
//         @media (prefers-color-scheme: dark) {
//           .aioa-icon {
//             filter: invert(100%);
//           }
//         }
//       `}</style>
//     </div>
//   )
// }

'use client'

import React from 'react'
import { useModal } from '@payloadcms/ui'
import { CustomPluginModal } from './CustomPluginModal.js'

export const BeforeDashboardClient: React.FC = () => {
  const { openModal } = useModal()
  const modalSlug = 'aioa-plugin-modal'

  return (
    <div
      onClick={() => openModal(modalSlug)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
        padding: '0.5rem 1rem',
        borderRadius: '6px',
        userSelect: 'none',
        color: 'var(--theme-elevation-800)',
        fontSize: '0.9rem',
      }}
    >
      <span>SkynetAccessibility Scanner</span>
      <CustomPluginModal />
    </div>
  )
}
