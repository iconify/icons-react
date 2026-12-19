import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8835xb0o.css';
import '../../css/q/qpuvw3cfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a8835xb0o"/><path class="qpuvw3cfe"/></g>`,
		"fallback": "fmicon:save-2-broken",
	});
}

export default Component;
