import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wfpzo2blb.css';
import '../../css/f/frp4p72zx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wfpzo2blb"/><path class="frp4p72zx"/></g>`,
		"fallback": "fmicon:volume-low-2-broken",
	});
}

export default Component;
