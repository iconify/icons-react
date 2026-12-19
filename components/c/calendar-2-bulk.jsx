import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pit-peb6o.css';
import '../../css/z/zwf_t_ftx.css';
import '../../css/h/hox43xjcg.css';
import '../../css/j/jzf2_3vlb.css';
import '../../css/v/vqly0tbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pit-peb6o"/><path class="zwf_t_ftx"/><path class="hox43xjcg"/><path class="jzf2_3vlb"/><path class="vqly0tbgq"/></g>`,
		"fallback": "fmicon:calendar-2-bulk",
	});
}

export default Component;
