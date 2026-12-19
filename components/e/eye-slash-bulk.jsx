import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qpgrj2rnq.css';
import '../../css/k/kc59x2b8m.css';
import '../../css/a/apit_acch.css';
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
		"content": `<g class="cuyn6tgcc"><path class="qpgrj2rnq"/><path class="kc59x2b8m"/><path class="apit_acch"/><path class="uurxrmb4t"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:eye-slash-bulk",
	});
}

export default Component;
