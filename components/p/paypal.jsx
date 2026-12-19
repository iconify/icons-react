import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/v/vpw-ljblk.css';
import '../../css/o/ou5vh65bl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="vpw-ljblk"/><path class="ou5vh65bl"/></g>`,
		"fallback": "fmicon:paypal",
	});
}

export default Component;
