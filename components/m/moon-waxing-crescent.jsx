import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pizsjr-rs.css';
import '../../css/e/e5aoek5kp.css';
import '../../css/e/e6d2o3bsq.css';
import '../../css/n/nzo37dhab.css';
import '../../css/q/q9hy4jb4b.css';
import '../../css/w/wjrptu0pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pizsjr-rs"/><circle class="e5aoek5kp"/><circle class="e6d2o3bsq"/><circle class="nzo37dhab"/><circle class="q9hy4jb4b"/><circle class="wjrptu0pi"/></g>`,
		"fallback": "nodo:moon-waxing-crescent",
	});
}

export default Component;
