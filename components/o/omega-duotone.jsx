import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zke8w7bts.css';
import '../../css/q/q272w5boe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zke8w7bts"/><path class="q272w5boe"/></g>`,
		"fallback": "kineticons:omega-duotone",
	});
}

export default Component;
