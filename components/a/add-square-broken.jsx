import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnmy3ubve.css';
import '../../css/q/qk5q1is5o.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/f/f0jxnpbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lnmy3ubve"/><path class="qk5q1is5o"/><path class="dv6re0b-t"/><path class="f0jxnpbln"/></g>`,
		"fallback": "fmicon:add-square-broken",
	});
}

export default Component;
