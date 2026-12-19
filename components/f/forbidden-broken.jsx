import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/krw7zp19h.css';
import '../../css/x/x44b0o9ee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="krw7zp19h"/><path class="x44b0o9ee"/></g>`,
		"fallback": "fmicon:forbidden-broken",
	});
}

export default Component;
