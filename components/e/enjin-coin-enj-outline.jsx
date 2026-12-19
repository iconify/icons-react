import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/s/s_nv02hbt.css';
import '../../css/k/k_v6alr8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="s_nv02hbt"/><path class="k_v6alr8s"/></g>`,
		"fallback": "fmicon:enjin-coin-enj-outline",
	});
}

export default Component;
