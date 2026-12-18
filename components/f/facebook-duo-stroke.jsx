import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vfj1v-xjn.css';
import '../../css/u/uq3b3jrsg.css';
import '../../css/p/pxs-ddbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vfj1v-xjn"/><path class="uq3b3jrsg"/><path class="pxs-ddbvh"/>`,
		"fallback": "pikaicons:facebook-duo-stroke",
	});
}

export default Component;
