import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tm-0ejvrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tm-0ejvrz"/>`,
		"fallback": "kineticons:stackshare-logo-filled",
	});
}

export default Component;
