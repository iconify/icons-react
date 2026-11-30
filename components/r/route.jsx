import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c0dp1z1iz.css';
import '../../css/f/fz-v0sr0z.css';
import '../../css/y/y2re1lzcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c0dp1z1iz"/><path class="fz-v0sr0z"/><path class="y2re1lzcj"/></g>`,
		"fallback": "kubai-line:route",
	});
}

export default Component;
