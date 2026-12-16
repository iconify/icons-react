import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/unwjc6bdv.css';
import '../../css/a/a3_jgl5ws.css';
import '../../css/m/mvqmipbvn.css';
import '../../css/l/lcgl5cbgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="unwjc6bdv"/><path class="a3_jgl5ws wm-a"/><path class="mvqmipbvn wm-k"/><path class="lcgl5cbgx wm-a"/></g>`,
		"fallback": "withicons:caravan-sketch",
	});
}

export default Component;
