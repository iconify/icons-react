import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhw7iybis.css';
import '../../css/q/qapithofq.css';
import '../../css/h/hagf1_bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bhw7iybis"/><path class="qapithofq"/><path class="hagf1_bsa"/></g>`,
		"fallback": "fmicon:mouse-square-broken",
	});
}

export default Component;
