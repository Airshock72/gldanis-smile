import usePointerEffects from 'src/hooks/usePointerEffects.ts'

/** The neon ring and dot. usePointerEffects moves them and turns them on only for a fine pointer. */
const CustomCursor = () => {
  const { ringRef, dotRef } = usePointerEffects()

  return (
    <>
      <div ref={ringRef} aria-hidden='true' className='cursor-ring' />
      <div ref={dotRef} aria-hidden='true' className='cursor-dot' />
    </>
  )
}

export default CustomCursor
