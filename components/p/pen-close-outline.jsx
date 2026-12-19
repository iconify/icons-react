import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i71b_pnlz.css';
import '../../css/o/ozbguxtbm.css';
import '../../css/a/afuxn6dpc.css';
import '../../css/f/f7ax72b_v.css';
import '../../css/w/w8njfvb7z.css';
import '../../css/k/kmund-hfb.css';
import '../../css/d/d1q1cgbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i71b_pnlz"/><path class="ozbguxtbm"/><path class="afuxn6dpc"/><path class="f7ax72b_v"/><path class="w8njfvb7z"/><path class="kmund-hfb"/><path class="d1q1cgbfq"/></g>`,
		"fallback": "fmicon:pen-close-outline",
	});
}

export default Component;
