import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ar7m7ib5d.css';
import '../../css/p/p0ukqbdyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ar7m7ib5d"/><path class="p0ukqbdyj"/></g>`,
		"fallback": "kubai-line:cloud-check",
	});
}

export default Component;
