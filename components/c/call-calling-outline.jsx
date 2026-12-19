import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eu0tqjbko.css';
import '../../css/q/qew4stbtg.css';
import '../../css/t/tvu_2_o3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eu0tqjbko"/><path class="qew4stbtg"/><path class="tvu_2_o3g"/></g>`,
		"fallback": "fmicon:call-calling-outline",
	});
}

export default Component;
