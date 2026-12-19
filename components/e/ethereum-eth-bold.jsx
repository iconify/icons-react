import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rvgxreb1s.css';
import '../../css/a/atju9c87m.css';
import '../../css/z/zi8g1nbpm.css';
import '../../css/r/r5_g_koqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rvgxreb1s"/><path class="atju9c87m"/><path class="zi8g1nbpm"/><path class="r5_g_koqq"/></g>`,
		"fallback": "fmicon:ethereum-eth-bold",
	});
}

export default Component;
