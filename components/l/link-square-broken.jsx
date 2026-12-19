import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/h/halwfrlgt.css';
import '../../css/l/lmvwbqb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="halwfrlgt"/><path class="lmvwbqb1o"/></g>`,
		"fallback": "fmicon:link-square-broken",
	});
}

export default Component;
