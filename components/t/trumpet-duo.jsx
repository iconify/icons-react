import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mz52isg5o.css';
import '../../css/w/wbkrq8luj.css';
import '../../css/i/ijejc5g-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mz52isg5o"/><path class="wbkrq8luj wm-a"/><path class="ijejc5g-y"/></g>`,
		"fallback": "withicons:trumpet-duo",
	});
}

export default Component;
