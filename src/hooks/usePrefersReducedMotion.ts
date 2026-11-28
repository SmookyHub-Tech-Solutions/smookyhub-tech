import {useSyncExternalStore} from 'react'

const media=typeof window==='undefined'?undefined:window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe=(notify:()=>void)=>{
  media?.addEventListener('change',notify)
  return ()=>media?.removeEventListener('change',notify)
}

/** Reacts immediately when the visitor changes the operating-system preference. */
export function usePrefersReducedMotion(){
  return useSyncExternalStore(subscribe,()=>media?.matches??true,()=>true)
}
