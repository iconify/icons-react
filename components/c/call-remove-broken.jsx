import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kf71h0byp.css';
import '../../css/v/vwvlrmb8k.css';
import '../../css/a/aao9s1bvw.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kf71h0byp"/><path class="vwvlrmb8k"/><path class="aao9s1bvw"/><path class="zel-v1vxz"/></g>`,
		"fallback": "fmicon:call-remove-broken",
	});
}

export default Component;
