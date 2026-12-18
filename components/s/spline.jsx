import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oi5easovm.css';
import '../../css/u/ue77knbwv.css';
import '../../css/a/aoln2pzyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oi5easovm"/><path class="ue77knbwv"/><path class="aoln2pzyr"/></g>`,
		"fallback": "kubai-line:spline",
	});
}

export default Component;
