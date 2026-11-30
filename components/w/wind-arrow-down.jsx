import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yn65uwbmt.css';
import '../../css/q/q5cgpmb4r.css';
import '../../css/d/djanaiu4g.css';
import '../../css/a/ae3yk2bar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yn65uwbmt"/><path class="q5cgpmb4r"/><path class="djanaiu4g"/><path class="ae3yk2bar"/></g>`,
		"fallback": "kineticons:wind-arrow-down",
	});
}

export default Component;
