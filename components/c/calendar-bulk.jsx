import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lb5-mu6mg.css';
import '../../css/z/zwf_t_ftx.css';
import '../../css/e/e1grn3twz.css';
import '../../css/s/s024kgbim.css';
import '../../css/h/hj8e_4taw.css';
import '../../css/l/l8wzzybhh.css';
import '../../css/l/l6cayvbtk.css';
import '../../css/c/cberk4atn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lb5-mu6mg"/><path class="zwf_t_ftx"/><path class="e1grn3twz"/><path class="s024kgbim"/><path class="hj8e_4taw"/><path class="l8wzzybhh"/><path class="l6cayvbtk"/><path class="cberk4atn"/></g>`,
		"fallback": "fmicon:calendar-bulk",
	});
}

export default Component;
