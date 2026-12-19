import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x44b0o9ee.css';
import '../../css/k/ktxcwbcso.css';
import '../../css/b/b4fi_4bhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x44b0o9ee"/><path class="ktxcwbcso"/><path class="b4fi_4bhm"/></g>`,
		"fallback": "fmicon:forbidden-2-broken",
	});
}

export default Component;
