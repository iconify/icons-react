import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cir84wb_f.css';
import '../../css/l/llcddxb8h.css';
import '../../css/u/urv8rrysa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cir84wb_f"/><path class="llcddxb8h"/><path class="urv8rrysa"/></g>`,
		"fallback": "fmicon:archive-slash-outline",
	});
}

export default Component;
