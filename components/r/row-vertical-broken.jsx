import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p7ygzr2tu.css';
import '../../css/r/rb90lib5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p7ygzr2tu"/><path class="rb90lib5r"/></g>`,
		"fallback": "fmicon:row-vertical-broken",
	});
}

export default Component;
