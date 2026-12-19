import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vn2v1qwvq.css';
import '../../css/q/qbnlo887d.css';
import '../../css/i/i3do4-bhm.css';
import '../../css/v/v446d66ep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vn2v1qwvq"/><path class="qbnlo887d"/><path class="i3do4-bhm"/><path class="v446d66ep"/></g>`,
		"fallback": "fmicon:filter-add-broken",
	});
}

export default Component;
