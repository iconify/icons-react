import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kcvxqzbbl.css';
import '../../css/i/ivagpu9bt.css';
import '../../css/x/xodju9bvn.css';
import '../../css/d/d8ybalb0b.css';
import '../../css/q/q6__uqq9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kcvxqzbbl"/><path class="ivagpu9bt"/><path class="xodju9bvn"/><path class="d8ybalb0b"/><path class="q6__uqq9g"/></g>`,
		"fallback": "kineticons:squirrel-duotone",
	});
}

export default Component;
