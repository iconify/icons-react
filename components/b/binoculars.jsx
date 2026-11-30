import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/glnbd0zwl.css';
import '../../css/j/jl7j__q1e.css';
import '../../css/w/wlo5mpb6m.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="glnbd0zwl"/><path class="jl7j__q1e"/><path class="wlo5mpb6m"/></g>`,
		"fallback": "kubai-duotone:binoculars",
	});
}

export default Component;
