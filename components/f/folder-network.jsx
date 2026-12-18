import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/djdq11p5c.css';
import '../../css/m/m2eeltb9v.css';
import '../../css/c/cavwvcc8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="djdq11p5c"/><path class="m2eeltb9v"/><path class="cavwvcc8g"/></g>`,
		"fallback": "kubai-line:folder-network",
	});
}

export default Component;
