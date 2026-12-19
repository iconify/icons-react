import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wz67o019l.css';
import '../../css/d/dqxnvd4sm.css';
import '../../css/y/ydkw3d61g.css';
import '../../css/p/psxdvqblc.css';
import '../../css/r/rc-h1fmkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wz67o019l"/><path class="dqxnvd4sm"/><path class="ydkw3d61g"/><path class="psxdvqblc"/><path class="rc-h1fmkl"/></g>`,
		"fallback": "fmicon:clipboard-text-broken",
	});
}

export default Component;
