import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyu7wbb9p.css';
import '../../css/m/m00_hwyer.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tyu7wbb9p"/><path class="m00_hwyer"/></g>`,
		"fallback": "fmicon:magic-star-broken",
	});
}

export default Component;
