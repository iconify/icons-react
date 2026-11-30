import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/b/b03x4qbai.css';
import '../../css/i/izkbhz86a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="b03x4qbai"/><path class="izkbhz86a"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-e-duotone",
	});
}

export default Component;
