import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_5c6tkbx.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_5c6tkbx"/><path class="t-007b-3c"/><path class="nuft6k_mb"/></g>`,
		"fallback": "fmicon:receipt-broken",
	});
}

export default Component;
