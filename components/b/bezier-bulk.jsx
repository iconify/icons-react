import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqkq5fb8o.css';
import '../../css/v/vnou9gsth.css';
import '../../css/w/wpm2y0b2o.css';
import '../../css/q/q7yg16bgn.css';
import '../../css/v/vh65f6r3j.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s4n7v9bcs.css';
import '../../css/v/vx5o4bbtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqkq5fb8o"/><path class="vnou9gsth"/><path class="wpm2y0b2o"/><path class="q7yg16bgn"/><path class="vh65f6r3j"/><g class="n52mgrb1s"><path class="s4n7v9bcs"/><path class="vx5o4bbtg"/></g></g>`,
		"fallback": "fmicon:bezier-bulk",
	});
}

export default Component;
