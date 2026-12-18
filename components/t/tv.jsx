import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kotufo0io.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kotufo0io"/>`,
		"fallback": "pikaicons:tv",
	});
}

export default Component;
