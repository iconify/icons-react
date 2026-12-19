import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyo340bcr.css';
import '../../css/k/kzcwvr8ty.css';
import '../../css/t/t2kc1kb5q.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vyo340bcr"/><path class="kzcwvr8ty"/><path class="t2kc1kb5q"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:spotify-broken",
	});
}

export default Component;
