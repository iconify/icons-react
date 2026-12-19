import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ns9ck4loj.css';
import '../../css/m/mt6b32bvt.css';
import '../../css/o/obpwq5b_z.css';
import '../../css/u/u84w02k9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ns9ck4loj"/><path class="mt6b32bvt"/><path class="obpwq5b_z"/><path class="u84w02k9f"/></g>`,
		"fallback": "fmicon:binance-usd-busd-broken",
	});
}

export default Component;
