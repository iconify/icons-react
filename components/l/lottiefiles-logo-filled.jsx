import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/utkp3zsrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="utkp3zsrg"/>`,
		"fallback": "kineticons:lottiefiles-logo-filled",
	});
}

export default Component;
