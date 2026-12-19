import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ep8z0vqww.css';
import '../../css/c/ck611y6rm.css';
import '../../css/v/v0r7s0f6c.css';
import '../../css/x/x7814_ufr.css';
import '../../css/v/vt-t7r9_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ep8z0vqww"/><path class="ck611y6rm"/></g><path class="v0r7s0f6c"/><path class="x7814_ufr"/><path class="vt-t7r9_p"/></g>`,
		"fallback": "fmicon:export-2-duotone",
	});
}

export default Component;
