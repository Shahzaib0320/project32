import Image from 'next/image'

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Next.js Website</h1>
      <Image 
        src={"/blogging.jpg"}
        alt="Hero"
        width={600}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
    </div>
  )
}

export default Home
