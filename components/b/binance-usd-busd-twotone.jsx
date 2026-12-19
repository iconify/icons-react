import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ns9ck4loj.css';
import '../../css/v/v9fceubiw.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/k/kbgr_pkiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ns9ck4loj"/><path class="v9fceubiw"/><path class="obpwq5b_z"/><path class="kbgr_pkiz"/></g>`,
		"fallback": "fmicon:binance-usd-busd-twotone",
	});
}

export default Component;
