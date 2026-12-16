import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uczuge8pi.css';
import '../../css/w/wyhoi_kot.css';
import '../../css/n/nsuhk0l0h.css';
import '../../css/d/d1diqbczz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="uczuge8pi wm-deco"/><path class="wm-deco wyhoi_kot"/><path class="nsuhk0l0h wm-k"/><path class="d1diqbczz wm-k"/></g>`,
		"fallback": "withicons:signal-zero-blueprint",
	});
}

export default Component;
