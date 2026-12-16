import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aq3ab_blb.css';
import '../../css/i/iq9-upg2x.css';
import '../../css/c/c7qdeqocm.css';
import '../../css/t/t_3_jebcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aq3ab_blb"/><path class="iq9-upg2x"/><path class="c7qdeqocm wm-a"/><path class="t_3_jebcw wm-a"/></g>`,
		"fallback": "withicons:vr-headset-duo",
	});
}

export default Component;
