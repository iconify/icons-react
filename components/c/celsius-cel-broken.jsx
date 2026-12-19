import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpkwanbjr.css';
import '../../css/n/n717ttbmb.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kpkwanbjr"/><path class="n717ttbmb"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:celsius-cel-broken",
	});
}

export default Component;
