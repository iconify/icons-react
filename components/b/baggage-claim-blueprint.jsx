import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/p/prmoh0bnt.css';
import '../../css/o/ofbrvy63y.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/w/wh_u_ub-d.css';
import '../../css/k/kflsjgbiv.css';
import '../../css/e/e0m324b8i.css';
import '../../css/d/d0t9jmkyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="prmoh0bnt wm-deco"/><path class="ofbrvy63y wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="wh_u_ub-d wm-k"/><path class="kflsjgbiv wm-a"/><path class="e0m324b8i wm-k"/><path class="d0t9jmkyi wm-k"/></g>`,
		"fallback": "withicons:baggage-claim-blueprint",
	});
}

export default Component;
