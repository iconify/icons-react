import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rirfmy_4g.css';
import '../../css/h/hpmezjiwm.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/l/l0a7r7bqe.css';
import '../../css/y/y2lr1p2xw.css';
import '../../css/r/rf7jg9cdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rirfmy_4g"/><path class="hpmezjiwm"/><path class="fedpg_vtg"/><path class="l0a7r7bqe"/><path class="y2lr1p2xw"/><path class="rf7jg9cdp"/></g>`,
		"fallback": "fmicon:firstline-broken",
	});
}

export default Component;
