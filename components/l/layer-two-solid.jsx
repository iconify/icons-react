import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kes5xqbrn.css';
import '../../css/r/red7x1_2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kes5xqbrn"/><path class="red7x1_2u"/>`,
		"fallback": "pikaicons:layer-two-solid",
	});
}

export default Component;
