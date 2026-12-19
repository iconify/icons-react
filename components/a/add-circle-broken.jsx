import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/l/lnmy3ubve.css';
import '../../css/q/qk5q1is5o.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dv6re0b-t"/><path class="lnmy3ubve"/><path class="qk5q1is5o"/><path class="dv6re0b-t"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:add-circle-broken",
	});
}

export default Component;
