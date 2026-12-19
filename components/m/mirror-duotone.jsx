import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ae9yjihfn.css';
import '../../css/d/djky4cbkr.css';
import '../../css/c/c0k1k_b-f.css';
import '../../css/v/vp02fwe-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ae9yjihfn"/><path class="djky4cbkr"/></g><path class="c0k1k_b-f"/><path class="vp02fwe-w"/></g>`,
		"fallback": "fmicon:mirror-duotone",
	});
}

export default Component;
