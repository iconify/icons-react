import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xai3qibjf.css';
import '../../css/e/e3wulhx1w.css';
import '../../css/b/bzlm84b_m.css';
import '../../css/i/i3nro56ck.css';
import '../../css/x/x9vgz1yna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xai3qibjf"/><path class="e3wulhx1w"/><path class="bzlm84b_m"/><path class="i3nro56ck"/><path class="x9vgz1yna"/></g>`,
		"fallback": "fmicon:ui8-broken",
	});
}

export default Component;
