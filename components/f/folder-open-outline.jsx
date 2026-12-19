import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smwc-1b3e.css';
import '../../css/h/h8js1jbqv.css';
import '../../css/z/zmvae2jib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="smwc-1b3e"/><path class="h8js1jbqv"/><path class="zmvae2jib"/></g>`,
		"fallback": "fmicon:folder-open-outline",
	});
}

export default Component;
