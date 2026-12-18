import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q5ebqzbin.css';
import '../../css/a/azbmbwb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q5ebqzbin"/><path class="azbmbwb1y"/>`,
		"fallback": "pikaicons:pin-contrast",
	});
}

export default Component;
