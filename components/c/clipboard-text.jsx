import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wz67o019l.css';
import '../../css/d/dqxnvd4sm.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/l/l2qpixbiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wz67o019l"/><path class="dqxnvd4sm"/><path class="d1-63ob8i"/><path class="l2qpixbiq"/></g>`,
		"fallback": "fmicon:clipboard-text",
	});
}

export default Component;
