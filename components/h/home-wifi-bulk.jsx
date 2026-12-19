import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/txzaf1u5e.css';
import '../../css/l/lvzu5gxcn.css';
import '../../css/l/l2eqd7b0k.css';
import '../../css/i/ibbrs0bon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="txzaf1u5e"/><path class="lvzu5gxcn"/><path class="l2eqd7b0k"/><path class="ibbrs0bon"/></g>`,
		"fallback": "fmicon:home-wifi-bulk",
	});
}

export default Component;
