import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/h/hwgg4uizl.css';
import '../../css/j/jskukib-e.css';
import '../../css/k/k54dq1xmb.css';
import '../../css/g/ghwmv4vfc.css';
import '../../css/c/cenql0bla.css';
import '../../css/l/l_9on5b5h.css';
import '../../css/s/sy5peybxn.css';
import '../../css/l/l98m7eb5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="hwgg4uizl"/><path class="jskukib-e"/><path class="k54dq1xmb"/><path class="ghwmv4vfc"/><path class="cenql0bla"/><path class="l_9on5b5h"/><path class="sy5peybxn"/><path class="l98m7eb5o"/></g>`,
		"fallback": "fmicon:calendar-outline",
	});
}

export default Component;
