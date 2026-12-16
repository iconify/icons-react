import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rl-htpeot.css';
import '../../css/l/la3vh--al.css';
import '../../css/d/din6_vbnq.css';
import '../../css/b/bina4xbdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rl-htpeot wm-shadow"/><path class="la3vh--al"/><path class="din6_vbnq"/><path class="bina4xbdp"/></g>`,
		"fallback": "withicons-retro:rotate-3d",
	});
}

export default Component;
