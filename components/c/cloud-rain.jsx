import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v9fhywbhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v9fhywbhm"/>`,
		"fallback": "pikaicons:cloud-rain",
	});
}

export default Component;
