import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/g/gyt-bb83d.css';
import '../../css/e/ed8oi9b1h.css';
import '../../css/t/tzesgxbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="gyt-bb83d"/><path class="ed8oi9b1h"/><path class="tzesgxbdi"/></g>`,
		"fallback": "fmicon:emoji-happy-broken",
	});
}

export default Component;
