import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/d/dfywetbqq.css';
import '../../css/z/z7c_g4ton.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="dfywetbqq"/><path class="z7c_g4ton"/></g>`,
		"fallback": "kubai-line:align-start-horizontal",
	});
}

export default Component;
