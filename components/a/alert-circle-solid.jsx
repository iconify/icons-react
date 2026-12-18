import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oios05wsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oios05wsy"/>`,
		"fallback": "pikaicons:alert-circle-solid",
	});
}

export default Component;
