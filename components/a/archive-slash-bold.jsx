import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kvqp2_bqx.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/r/rombs9hqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kvqp2_bqx"/><path class="q-l93-bwv"/><path class="rombs9hqk"/></g>`,
		"fallback": "fmicon:archive-slash-bold",
	});
}

export default Component;
