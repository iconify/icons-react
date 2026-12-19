import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r72mhfb0c.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8k6pfw8t.css';
import '../../css/i/isahlybkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r72mhfb0c secondary"/><g class="dt0cm9dhy primary"><path class="c8k6pfw8t"/><path class="isahlybkq"/></g>`,
		"fallback": "iconaut:room-voice-isolation-duo",
	});
}

export default Component;
