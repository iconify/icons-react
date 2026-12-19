import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oq1q8sbgx.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/w/wyx_e2jfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oq1q8sbgx"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="wyx_e2jfn"/></g>`,
		"fallback": "fmicon:card-broken",
	});
}

export default Component;
