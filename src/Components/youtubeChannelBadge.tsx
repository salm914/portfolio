import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState,useEffect } from 'react'

export default function MyModal() {
  let [isOpen, setIsOpen] = useState(false)

    useEffect(()=>{
       let timer = setTimeout(()=>{
        setIsOpen(true)
       },1000) 
       return ()=> clearTimeout(timer)
    },[])

  function close() {
    setIsOpen(false)
  }

  return (
    <>
      

      <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close} __demoMode>
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-base/7 font-medium text-white">
                Youtube Channel
              </DialogTitle>
                <iframe width="100%" height="315" src="https://www.youtube.com/embed/2zQ_Th6CoiQ?si=kE3xjKOdwLeunnDH" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                <p className="mt-2 text-sm/6 text-white/50">
                I created this channel to share practical, beginner-friendly tutorials on full stack JavaScript, covering React.js, Golang, Next.js, Node.js, Express.js, and MongoDB. I also explore how to integrate LLM APIs like Claude and OpenAI into real applications, with clear examples on prompt design, structured outputs, and tool calling.
              </p>
              <div className="mt-4">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                  onClick={close}
                >
                  Close
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}
