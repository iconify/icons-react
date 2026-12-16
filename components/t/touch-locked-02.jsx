import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/c_fv5d2kk.css';
import '../../css/p/pg1i_usvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="c_fv5d2kk"/><path class="pg1i_usvg"/></g>`,
		"fallback": "hugeicons:touch-locked-02",
	});
}

export default Component;
