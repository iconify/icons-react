import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hagf1_bsa.css';
import '../../css/f/fhlc-pbvp.css';
import '../../css/s/soeookbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hagf1_bsa"/><path class="fhlc-pbvp"/><path class="soeookbjd"/></g>`,
		"fallback": "fmicon:mouse-circle-broken",
	});
}

export default Component;
