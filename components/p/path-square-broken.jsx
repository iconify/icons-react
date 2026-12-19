import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/plo974b9b.css';
import '../../css/y/yw9o6vbdd.css';
import '../../css/b/bopn9f-nb.css';
import '../../css/b/bns2rl3-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="plo974b9b"/><path class="yw9o6vbdd"/><path class="bopn9f-nb"/><path class="bns2rl3-g"/></g>`,
		"fallback": "fmicon:path-square-broken",
	});
}

export default Component;
