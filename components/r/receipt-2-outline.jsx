import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/df7vsf5qk.css';
import '../../css/w/ww86_dc_l.css';
import '../../css/c/ceb2vjk1i.css';
import '../../css/g/gpimu6nqs.css';
import '../../css/a/aq87ajb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="df7vsf5qk"/><path class="ww86_dc_l"/><path class="ceb2vjk1i"/><path class="gpimu6nqs"/><path class="aq87ajb3h"/></g>`,
		"fallback": "fmicon:receipt-2-outline",
	});
}

export default Component;
