import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bii44ybvr.css';
import '../../css/u/ury76hbnu.css';
import '../../css/u/ulp_a-ipk.css';
import '../../css/r/r7re-ub8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="bii44ybvr"/><path class="ury76hbnu wm-shine"/><path class="ulp_a-ipk wm-k"/><path class="r7re-ub8b wm-a"/></g>`,
		"fallback": "withicons-kawaii:hand-coins",
	});
}

export default Component;
