import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/f/fn2q7ybcc.css';
import '../../css/d/dtteekxxi.css';
import '../../css/s/slwxbzbgt.css';
import '../../css/f/f9n40ibrf.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u62ew1eqb"/><path class="fn2q7ybcc"/><path class="dtteekxxi"/><path class="slwxbzbgt"/><path class="f9n40ibrf"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:arrange-circle-broken",
	});
}

export default Component;
