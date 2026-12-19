import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i42k-zjml.css';
import '../../css/k/kvqp2_bqx.css';
import '../../css/q/q-l93-bwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i42k-zjml"/><path class="kvqp2_bqx"/><path class="q-l93-bwv"/></g>`,
		"fallback": "fmicon:archive-slash-bulk",
	});
}

export default Component;
