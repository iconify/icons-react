import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmi06cb7u.css';
import '../../css/u/uz712lkhi.css';
import '../../css/p/pc42lgbts.css';
import '../../css/u/uz0xarbvo.css';
import '../../css/i/i4aj8ebgz.css';
import '../../css/i/iq2t2nb8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lmi06cb7u"/><path class="uz712lkhi"/><path class="pc42lgbts"/><path class="uz0xarbvo"/><path class="i4aj8ebgz"/><path class="iq2t2nb8l"/></g>`,
		"fallback": "kineticons:robot-arm",
	});
}

export default Component;
