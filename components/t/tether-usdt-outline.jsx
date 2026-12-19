import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pi1pp8qmt.css';
import '../../css/h/h7d_fxb5i.css';
import '../../css/a/a5xt1fbnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pi1pp8qmt"/><path class="h7d_fxb5i"/><path class="a5xt1fbnq"/></g>`,
		"fallback": "fmicon:tether-usdt-outline",
	});
}

export default Component;
