import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln1sp2btn.css';
import '../../css/q/q2rfthrts.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/c/ckaa0qb3t.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ln1sp2btn"/><path class="q2rfthrts"/><path class="ezb70ab4l"/><path class="ckaa0qb3t"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:refresh-circle-broken",
	});
}

export default Component;
