import './App.css'

const iconsURL = ""

function App() {
	return (
		<div className='flex flex-col justify-between w-full h-full'>
			<Header />
			<div className='flex flex-row'>
				<Sidebar />
				<Content />
			</div>
			<Footer />

		</div>
	)
}

const Header = () => {
	return (
		<div className='flex flex-row w-full justify-between'>
			<div id='left' className='flex flex-row justify-evenly'>
				<div className='flex flex-row'>
					<div id='logo' className='aspect-square'>
						<img src="/logo.img" alt="Project LOGO" />
					</div>
					<div id='name'>ACADEMIX</div>
				</div>
				<div id='links'>
					HOME
					LINKS
					API
				</div>
			</div>
			<div id='right' className='flex flex-row justify-items-end'>
				<img src={iconsURL + ""} alt="SETTINGS LOGO" className='aspect-square' />
				<img src={iconsURL + ""} alt="ACCOUNT LOGO" className='aspect-square' />
			</div>
		</div>
	)
}

const Sidebar = () => {
	return (
		<div className=''>
			Sidebar
		</div>
	)
}

const Content = () => {
	return (
		<div className=''>
			Content
		</div>
	)
}

const Footer = () => {
	return (
		<div className='bg-black'>
			Footer
		</div>
	)
}

export default App
