import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/a/ae-e09b3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="h2-2dgnfu"/><path class="ae-e09b3w"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:grid-2x2-duotone",
	});
}

export default Component;
