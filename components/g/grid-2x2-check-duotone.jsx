import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmxzxmb5e.css';
import '../../css/v/vlc021b-v.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qmxzxmb5e"/><path class="vlc021b-v"/><path class="l1f8f8wpk"/><path class="ql9w4rbqj"/></g>`,
		"fallback": "kineticons:grid-2x2-check-duotone",
	});
}

export default Component;
