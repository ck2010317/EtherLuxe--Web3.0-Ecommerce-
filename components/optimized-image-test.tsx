import Image from "next/image"

export default function OptimizedImageTest() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Next.js Image Test</h1>
      <Image src="/images/leather-jacket-1.png" alt="Test Leather Jacket" width={300} height={400} className="border" />
    </div>
  )
}
