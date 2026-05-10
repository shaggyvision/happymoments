
export default function Home() {
  return (
    <main style={{
      minHeight:'100vh',
      background:'linear-gradient(to bottom right,#4c1d95,#7c3aed)',
      color:'white',
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      flexDirection:'column',
      fontFamily:'sans-serif'
    }}>
      <h1 style={{fontSize:'3rem'}}>Happy Moments Xudapu</h1>
      <p>WhatsApp QR Edition</p>

      <button style={{
        marginTop:'20px',
        background:'#a855f7',
        border:'none',
        padding:'14px 28px',
        borderRadius:'12px',
        color:'white',
        fontSize:'18px',
        cursor:'pointer'
      }}>
        Conectar WhatsApp
      </button>
    </main>
  )
}
