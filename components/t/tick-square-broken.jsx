import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/a/atsg96b-x.css';
import '../../css/j/j9ykipbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="atsg96b-x"/><path class="j9ykipbiv"/></g>`,
		"fallback": "fmicon:tick-square-broken",
	});
}

export default Component;
