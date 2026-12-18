import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nd_-iq39z.css';
import '../../css/j/jl8fr_jgr.css';
import '../../css/z/zxfnaxbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nd_-iq39z"/><path class="jl8fr_jgr"/><path class="zxfnaxbjl"/></g>`,
		"fallback": "kubai-line:search-check",
	});
}

export default Component;
