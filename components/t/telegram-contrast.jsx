import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q90agxhii.css';
import '../../css/k/kdl7etbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q90agxhii"/><path class="kdl7etbug"/>`,
		"fallback": "pikaicons:telegram-contrast",
	});
}

export default Component;
