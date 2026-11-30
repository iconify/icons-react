import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yfmzyz2gf.css';
import '../../css/m/m4vec2b7h.css';
import '../../css/u/uok9aifay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yfmzyz2gf"/><path class="m4vec2b7h"/><path class="uok9aifay"/><path class="m4vec2b7h"/></g>`,
		"fallback": "kineticons:user-duotone",
	});
}

export default Component;
