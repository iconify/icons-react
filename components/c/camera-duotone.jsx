import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/l/lql90bcan.css';
import '../../css/v/ve26q4blg.css';
import '../../css/i/i8gljx1je.css';
import '../../css/x/xxsj19zfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d2wj_xbtz"/><path class="p__hmlbrf"/><path class="lql90bcan"/></g><path class="ve26q4blg"/><path class="i8gljx1je"/><path class="xxsj19zfv"/></g>`,
		"fallback": "fmicon:camera-duotone",
	});
}

export default Component;
