import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ivjl83b6e.css';
import '../../css/s/seyjgb31m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ivjl83b6e"/><path class="seyjgb31m wm-a"/></g>`,
		"fallback": "withicons:taco",
	});
}

export default Component;
