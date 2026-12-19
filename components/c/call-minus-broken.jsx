import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zel-v1vxz.css';
import '../../css/j/jxhgo-syj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zel-v1vxz"/><path class="jxhgo-syj"/></g>`,
		"fallback": "fmicon:call-minus-broken",
	});
}

export default Component;
