import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/v/vtefbob7f.css';
import '../../css/j/jzkov3n1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="vtefbob7f"/><path class="jzkov3n1x"/></g>`,
		"fallback": "kineticons:line-dot-right-horizontal-duotone",
	});
}

export default Component;
