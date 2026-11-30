import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iaxpi7ctx.css';
import '../../css/r/r63eyfh3e.css';
import '../../css/h/hn573acsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iaxpi7ctx"/><path class="r63eyfh3e"/><path class="hn573acsp"/></g>`,
		"fallback": "kineticons:arrow-big-down-dash-filled",
	});
}

export default Component;
