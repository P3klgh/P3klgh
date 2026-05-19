export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Hi there 👋 I&apos;m Kenneth</h1>
        <p className="text-xl mb-8">
          🚀 .NET Developer | Tech Explorer | Builder of Digital Solutions
        </p>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">About Me</h2>
          <p className="mb-4">
            I&apos;m passionate about <strong>Full Stack Development, simulations, and web technologies</strong>. 
            My journey is focused on expanding skills across <strong>.NET, Python, DevOps, and emerging agentic AI features</strong>, 
            while also working on real-world applications in logistics, simulations, and system design.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">🔭 Current Projects</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <a 
                href="https://github.com/P3klgh/InventoryManagement" 
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Inventory Management System (Church PA Equipment)
              </a> 
              – A tailored solution to track, manage, and maintain audio/visual equipment used in church services.
            </li>
            <li>
              <a 
                href="https://thekencave.com" 
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                The Ken Cave
              </a> 
              – My personal site/blog where I document projects, share ideas, and explore new tech stacks.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">🌱 Currently Learning</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>.NET 8</strong> full stack development patterns</li>
            <li><strong>Agentic AI integrations</strong> into applications</li>
            <li><strong>DevOps practices</strong> (CI/CD pipelines, Docker, and cloud workflows)</li>
            <li><strong>Visualization tools</strong> like MapBox, Folium & PowerBI</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">📫 How to Reach Me</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              🌐 <a 
                href="https://thekencave.com" 
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                thekencave.com
              </a>
            </li>
            <li>📧 triphine.dsng@gmail.com</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">⚡ Fun Fact</h2>
          <p>
            When I&apos;m not coding, I&apos;m probably exploring <strong>new tech stacks</strong> or out fishing for dinner in the river.
          </p>
        </section>
      </div>
    </main>
  );
}
