import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/l/l98m7eb5o.css';
import '../../css/b/bj2r2ubam.css';
import '../../css/s/sndws3b8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="l98m7eb5o"/><path class="bj2r2ubam"/><path class="sndws3b8f"/></g>`,
		"fallback": "fmicon:note-text-outline",
	});
}

export default Component;
