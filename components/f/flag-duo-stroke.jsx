import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t3lj7_byc.css';
import '../../css/u/uad_w6bff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t3lj7_byc"/><path class="uad_w6bff"/>`,
		"fallback": "pikaicons:flag-duo-stroke",
	});
}

export default Component;
