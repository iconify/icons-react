import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cse80pb3k.css';
import '../../css/e/e85xk6brb.css';
import '../../css/k/kz1r_bb-l.css';
import '../../css/n/nnx1-ac8j.css';
import '../../css/p/pgc6371gf.css';
import '../../css/c/cpdug5k-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cse80pb3k"/><path class="e85xk6brb"/><path class="kz1r_bb-l"/><path class="nnx1-ac8j"/><path class="pgc6371gf"/><path class="cpdug5k-k"/></g>`,
		"fallback": "fmicon:money-tick-broken",
	});
}

export default Component;
