import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d84arobgu.css';
import '../../css/k/k82e0djgd.css';
import '../../css/w/wh14t4lwt.css';
import '../../css/q/qy4txydxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d84arobgu"/><path class="k82e0djgd"/></g><path class="wh14t4lwt"/><path class="qy4txydxj"/></g>`,
		"fallback": "fmicon:js-duotone",
	});
}

export default Component;
