import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rhfja-bqw.css';
import '../../css/r/rvmfcfb7b.css';
import '../../css/q/qu3_ugb5r.css';
import '../../css/q/q9onlippt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="rhfja-bqw wm-k"/><path class="rvmfcfb7b wm-a"/><path class="qu3_ugb5r wm-k"/><path class="q9onlippt wm-a"/></g>`,
		"fallback": "withicons:trending-up-down-sketch",
	});
}

export default Component;
