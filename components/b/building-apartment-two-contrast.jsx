import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/loq915xua.css';
import '../../css/i/ishijgmaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="loq915xua"/><path class="ishijgmaa"/>`,
		"fallback": "pikaicons:building-apartment-two-contrast",
	});
}

export default Component;
