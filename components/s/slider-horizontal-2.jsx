import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/is08t52yx.css';
import '../../css/l/la-t5ub-o.css';
import '../../css/g/gnz91gbqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="is08t52yx"/><path class="la-t5ub-o"/><path class="gnz91gbqh"/></g>`,
		"fallback": "biskit:slider-horizontal-2",
	});
}

export default Component;
