import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtxuyznuf.css';
import '../../css/j/j4--b5u2o.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vtxuyznuf"/><path class="j4--b5u2o"/><path class="imb1_vbcb"/></g>`,
		"fallback": "fmicon:forward-square-broken",
	});
}

export default Component;
