import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/u/uqpp41f6w.css';
import '../../css/u/uxyzhxvwz.css';
import '../../css/r/r6zx28b8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f2j4vdbep"/><path class="h4ur6gb8c"/><path class="p0rrbmbkl"/><path class="sekj3oble"/><path class="uqpp41f6w"/><path class="uxyzhxvwz"/><path class="r6zx28b8c"/></g>`,
		"fallback": "kineticons:scan-text",
	});
}

export default Component;
