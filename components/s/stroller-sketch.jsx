import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/w2jaaeb1z.css';
import '../../css/a/a09llgb0o.css';
import '../../css/u/u776a9bij.css';
import '../../css/e/edwmgwuup.css';
import '../../css/z/zk0cu5r_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="w2jaaeb1z"/><path class="a09llgb0o wm-k"/><path class="u776a9bij wm-k"/><path class="edwmgwuup wm-a"/><path class="wm-k zk0cu5r_l"/></g>`,
		"fallback": "withicons:stroller-sketch",
	});
}

export default Component;
