import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rupc0hv-a.css';
import '../../css/a/ax7dfccfy.css';
import '../../css/a/ao5zf8bxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rupc0hv-a"/><path class="ax7dfccfy"/><path class="ao5zf8bxq"/><path class="rupc0hv-a"/></g>`,
		"fallback": "kineticons:balloon-duotone",
	});
}

export default Component;
