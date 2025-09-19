import './App.css'

const iconsURL = ""

function App() {
	return (
		<>
			<div className="flex flex-col flex-grow h-full">
				<Header />
				<Body />
				<Footer />
			</div>
		</>
	)
}

const Header = () => {
	const topbar = "bg-cyan-400 flex items-center h-1/12"
	const logo = "w-1/6 text-center px-5 mx-2 font-bold text-xl bg-black text-white"
	const menu_items = "bg-white text-[#0cc3e6] px-5 py-2 mx-2.5 border-none text-xl font-bold cursor-pointer"
	return (
		<div className={topbar}>
			<div className={logo}>LOGO</div>
			<button className={menu_items}>HOME</button>
			<button className={menu_items}>TEACHER</button>
			<button className={menu_items}>STUDENT</button>
			<button className={menu_items}>ADMIN</button>
			<div className="flex flex-grow"></div>
			<button className={menu_items}>ACCOUNT</button>
			<button className={menu_items}>SETTINGS</button>
		</div>
	)
}

const Body = () => {
	return (
		<div className="flex flex-row flex-grow">
			<Sidebar />
			<Content />
		</div>
	)
}

const Sidebar = () => {
	const sidebar = "flex flex-col w-1/6 bg-[linear-gradient(to_bottom,#a0e7f5,#6f91ff)] p-0"
	const sidebar_items = "flex flex-col bg-[#7da6ff] m-2.5 h-16 rounded-xs text-center justify-center"
	return (
		<div className={sidebar}>
			<div className={sidebar_items}>Link1</div>
			<div className={sidebar_items}>Link2</div>
			<div className={sidebar_items}>Link3</div>
			<div className={sidebar_items}>Link4</div>
		</div>
	)
}

const Content = () => {
	return (
		<div className='flex flex-col items-center justify-center w-full text-center'>
			<p className=''>Content</p>
			<p>Hello World!</p>
		</div>
	)
}

const Footer = () => {
	return (
		<div className='bg-black h-1/12'>
			Footer
		</div>
	)
}

export default App
