import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y_80jmaqv.css';
import '../../css/k/kp33s6b6s.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qg_lqb2mk.css';
import '../../css/u/uephp7bft.css';
import '../../css/o/o7reuj8aa.css';
import '../../css/b/bpz1e4blf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y_80jmaqv"/><path class="kp33s6b6s"/><g class="n52mgrb1s"><path class="qg_lqb2mk"/><path class="uephp7bft"/><path class="o7reuj8aa"/><path class="bpz1e4blf"/></g></g>`,
		"fallback": "fmicon:server-twotone",
	});
}

export default Component;
