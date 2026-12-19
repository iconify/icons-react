import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_osmacvp.css';
import '../../css/w/wz_zw6fgn.css';
import '../../css/c/cuu1vrr1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x_osmacvp"/><path class="wz_zw6fgn"/><path class="cuu1vrr1h"/></g>`,
		"fallback": "fmicon:coin-outline",
	});
}

export default Component;
