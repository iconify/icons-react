import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/biny64b4x.css';
import '../../css/i/iunujnq6u.css';
import '../../css/g/g869kp_cw.css';
import '../../css/i/i61dqh6cp.css';
import '../../css/z/zsvk374ay.css';
import '../../css/i/iiyafqbwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="biny64b4x wm-shadow"/><path class="iunujnq6u"/><path class="g869kp_cw"/><path class="i61dqh6cp"/><path class="zsvk374ay"/><path class="iiyafqbwo"/></g>`,
		"fallback": "withicons-retro:lungs",
	});
}

export default Component;
