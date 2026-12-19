import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uidcqmb6n.css';
import '../../css/o/ofc2ikjoc.css';
import '../../css/v/vwyuxfbjt.css';
import '../../css/w/w6v962x2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uidcqmb6n"/><path class="ofc2ikjoc"/><path class="vwyuxfbjt"/><path class="w6v962x2h"/></g>`,
		"fallback": "fmicon:export-2-broken",
	});
}

export default Component;
