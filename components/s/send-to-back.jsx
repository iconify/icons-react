import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/h0ia64b9m.css';
import '../../css/w/wcin94b3u.css';
import '../../css/c/cppw90b-a.css';
import '../../css/n/nemk-9oyl.css';
import '../../css/d/d78ajfbpp.css';
import '../../css/n/nw0k3qbhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="h0ia64b9m wm-shadow"/><path class="wcin94b3u"/><path class="cppw90b-a"/><path class="nemk-9oyl"/><path class="d78ajfbpp"/><path class="nw0k3qbhy"/></g>`,
		"fallback": "withicons-retro:send-to-back",
	});
}

export default Component;
