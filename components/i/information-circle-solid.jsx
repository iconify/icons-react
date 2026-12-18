import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sale9zhrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sale9zhrr"/>`,
		"fallback": "pikaicons:information-circle-solid",
	});
}

export default Component;
