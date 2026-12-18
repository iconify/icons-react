import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vmofqhb4z.css';
import '../../css/g/gk2qksbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vmofqhb4z"/><path class="gk2qksbkm"/>`,
		"fallback": "pikaicons:car-front-view-duo-stroke",
	});
}

export default Component;
