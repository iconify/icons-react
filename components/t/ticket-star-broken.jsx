import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9z-8wbqj.css';
import '../../css/e/e3oreloov.css';
import '../../css/e/evt_g4bsk.css';
import '../../css/o/oc3-51bay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s9z-8wbqj"/><path class="e3oreloov"/><path class="evt_g4bsk"/><path class="oc3-51bay"/></g>`,
		"fallback": "fmicon:ticket-star-broken",
	});
}

export default Component;
