import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i71b_pnlz.css';
import '../../css/v/vasi3tbdl.css';
import '../../css/l/lm9ljebxz.css';
import '../../css/f/f7ax72b_v.css';
import '../../css/w/w8njfvb7z.css';
import '../../css/c/cpd5l0sjo.css';
import '../../css/g/gfx-bibsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i71b_pnlz"/><path class="vasi3tbdl"/><path class="lm9ljebxz"/><path class="f7ax72b_v"/><path class="w8njfvb7z"/><path class="cpd5l0sjo"/><path class="gfx-bibsj"/></g>`,
		"fallback": "fmicon:pen-add-outline",
	});
}

export default Component;
