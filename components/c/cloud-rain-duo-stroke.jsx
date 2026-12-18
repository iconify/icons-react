import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/buh4jb4pu.css';
import '../../css/t/tyo29_b1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="buh4jb4pu"/><path class="tyo29_b1u"/>`,
		"fallback": "pikaicons:cloud-rain-duo-stroke",
	});
}

export default Component;
