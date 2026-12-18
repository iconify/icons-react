import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fle2a4nkd.css';
import '../../css/b/b7ywwrbmm.css';
import '../../css/j/jwka3ybyd.css';
import '../../css/w/w8i0sccwf.css';
import '../../css/t/tiwlr1b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fle2a4nkd"/><path class="b7ywwrbmm"/><path class="jwka3ybyd"/><path class="w8i0sccwf"/><path class="tiwlr1b1n"/></g>`,
		"fallback": "kubai-line:bot",
	});
}

export default Component;
