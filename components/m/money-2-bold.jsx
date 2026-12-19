import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/b/bm2v_-mgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pt6eikbjg"/><path class="bm2v_-mgj"/></g>`,
		"fallback": "fmicon:money-2-bold",
	});
}

export default Component;
