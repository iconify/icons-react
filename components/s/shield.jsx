import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwvtmg0ah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwvtmg0ah"/>`,
		"fallback": "pikaicons:shield",
	});
}

export default Component;
