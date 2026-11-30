import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jl4i_zbds.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/m/mcg2r1bcs.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jl4i_zbds"/><path class="o-lrzi39s"/><path class="mcg2r1bcs"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "kubai-line:user-round-plus",
	});
}

export default Component;
