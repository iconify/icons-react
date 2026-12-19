import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-_x-6ued.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t-_x-6ued"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:bluetooth-circle-broken",
	});
}

export default Component;
