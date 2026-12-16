import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h9j2egifn.css';
import '../../css/z/zy4pv539n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="h9j2egifn"/><path class="zy4pv539n"/></g>`,
		"fallback": "withicons-bauhaus:wallet-minimal",
	});
}

export default Component;
