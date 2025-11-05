'use client'

import React from 'react'
import { Modal, useModal } from '@payloadcms/ui'
import HomePage from './plugin.js'

export const CustomPluginModal: React.FC = () => {
  const { isModalOpen, closeModal } = useModal()
  const modalId = 'aioa-plugin-modal'

  return (
    <Modal
      slug={modalId}
      className="aioa-plugin-modal"
      title="SkynetAccessibility Scanner"
      open={isModalOpen(modalId)}
      onClose={() => closeModal(modalId)}
      style={{
        width: '80%',
        maxWidth: '80%',
        backgroundColor: '#ffffff',
        color: '#000000',
        borderRadius: '8px',
        padding: '24px',
        zIndex: 1000,
      }}
    >
      <HomePage />
    </Modal>
  )
}

// 'use client'

// import React from 'react'
// import { Modal, useModal } from '@payloadcms/ui'
// import HomePage from './plugin.js'

// export const CustomPluginModal: React.FC = () => {
//   const { modalState, closeModal } = useModal()
//   const modalSlug = 'aioa-plugin-modal'

//   // Check if open
//   const isOpen = modalState?.[modalSlug]?.isOpen ?? false

//   return (
//     <Modal
//       slug={modalSlug}
//       className="aioa-plugin-modal"
//       title="SkynetAccessibility Scanner"
//       open={isOpen}
//       onClose={() => closeModal(modalSlug)} // native close event
//       style={{
//         width: '80%',
//         maxWidth: '80%',
//         backgroundColor: '#ffffff',
//         color: '#000000',
//         borderRadius: '8px',
//         padding: '24px',
//         zIndex: 1000,
//         // position: 'relative',
//       }}
//     >
//       {/* ✅ Close button (works with Payload modal system) */}
//       <button
//         type="button"
//         onClick={() => closeModal(modalSlug)}
//         style={{
//           position: 'absolute',
//           top: '20px',
//           right: '20px',
//           background: 'transparent',
//           border: 'none',
//           cursor: 'pointer',
//           color: '#666',
//           fontSize: '24px',
//           lineHeight: 1,
//         }}
//         aria-label="Close"
//       >
//         &times;
//       </button>

//       <HomePage />
//     </Modal>
//   )
// }
