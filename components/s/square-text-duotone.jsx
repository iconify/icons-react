import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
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
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="uqpp41f6w"/><path class="uxyzhxvwz"/><path class="r6zx28b8c"/></g>`,
		"fallback": "kineticons:square-text-duotone",
	});
}

export default Component;
