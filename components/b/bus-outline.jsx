import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f9sgj94kb.css';
import '../../css/w/wum22wbne.css';
import '../../css/z/za--0zsby.css';
import '../../css/i/ib9t_s8wq.css';
import '../../css/v/v_ahdxbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f9sgj94kb"/><path class="wum22wbne"/><path class="za--0zsby"/><path class="ib9t_s8wq"/><path class="v_ahdxbmc"/></g>`,
		"fallback": "fmicon:bus-outline",
	});
}

export default Component;
