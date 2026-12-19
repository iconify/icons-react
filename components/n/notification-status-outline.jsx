import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/e/ecc2ugbos.css';
import '../../css/m/mzqjwfbpc.css';
import '../../css/g/g56bh1bhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="irw5ehsqm"/><path class="ecc2ugbos"/><path class="mzqjwfbpc"/><path class="g56bh1bhs"/></g>`,
		"fallback": "fmicon:notification-status-outline",
	});
}

export default Component;
