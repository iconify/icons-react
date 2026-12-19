import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v9bfrwp5x.css';
import '../../css/k/kc59x2b8m.css';
import '../../css/n/nz34d08pp.css';
import '../../css/u/uurxrmb4t.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v9bfrwp5x"/><path class="kc59x2b8m"/><path class="nz34d08pp"/><path class="uurxrmb4t"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:eye-slash-bold",
	});
}

export default Component;
