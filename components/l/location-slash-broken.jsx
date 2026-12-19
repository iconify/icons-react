import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e6mftraja.css';
import '../../css/y/ypjjv5l9t.css';
import '../../css/y/y_77k3b_j.css';
import '../../css/n/nw9_60bka.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e6mftraja"/><path class="ypjjv5l9t"/><path class="y_77k3b_j"/><path class="nw9_60bka"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:location-slash-broken",
	});
}

export default Component;
