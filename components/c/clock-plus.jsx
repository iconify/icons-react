import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jl4i_zbds.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/j/j8ivzdbyv.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jl4i_zbds"/><path class="ad03o1t6o"/><path class="j8ivzdbyv"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "kubai-line:clock-plus",
	});
}

export default Component;
