import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/y/y8k_accim.css';
import '../../css/g/gjl19fbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="seg7yc65s"/><path class="y8k_accim"/><path class="gjl19fbpb"/></g>`,
		"fallback": "fmicon:gallery-broken",
	});
}

export default Component;
