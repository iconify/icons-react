import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jl_l9_bkj.css';
import '../../css/p/pqabto71d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jl_l9_bkj"/><path class="pqabto71d"/></g>`,
		"fallback": "kubai-line:sparkles",
	});
}

export default Component;
