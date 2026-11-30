import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4s7isa1r.css';
import '../../css/r/rgbs3-g4c.css';
import '../../css/s/s5mkeab9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t4s7isa1r"/><path class="rgbs3-g4c"/><path class="s5mkeab9f"/></g>`,
		"fallback": "kineticons:history-duotone",
	});
}

export default Component;
