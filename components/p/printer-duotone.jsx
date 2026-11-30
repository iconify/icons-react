import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/afl16m7ed.css';
import '../../css/u/u6tiscq0f.css';
import '../../css/z/zrrrkac1p.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="afl16m7ed"/><path class="u6tiscq0f"/><path class="zrrrkac1p"/><path class="ny1ap76hj"/><path class="u6tiscq0f"/></g>`,
		"fallback": "kineticons:printer-duotone",
	});
}

export default Component;
