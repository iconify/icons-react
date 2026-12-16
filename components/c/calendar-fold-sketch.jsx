import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jvqktm8aq.css';
import '../../css/j/jsmawob_g.css';
import '../../css/l/lb9bkdw0o.css';
import '../../css/u/u97-kzb8d.css';
import '../../css/f/fbsm5j6wu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jvqktm8aq"/><path class="jsmawob_g wm-k"/><path class="lb9bkdw0o wm-a"/><path class="u97-kzb8d wm-k"/><path class="fbsm5j6wu wm-a"/></g>`,
		"fallback": "withicons:calendar-fold-sketch",
	});
}

export default Component;
