import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/w/w7rhtxhjn.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/x/x8ct2jbnd.css';
import '../../css/i/iqeeq-bmm.css';
import '../../css/p/pxrqsybld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="w7rhtxhjn"/></g><path class="ub1f--b6c"/><path class="x8ct2jbnd"/><path class="iqeeq-bmm"/><path class="pxrqsybld"/></g>`,
		"fallback": "fmicon:audio-square-duotone",
	});
}

export default Component;
