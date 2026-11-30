import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dw5tb5b-h.css';
import '../../css/n/nypiqbbfk.css';
import '../../css/h/h1c3v-b1n.css';
import '../../css/k/k236njbwa.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/i/iugk-7bxf.css';
import '../../css/o/ot_cmtu_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dw5tb5b-h"/><path class="nypiqbbfk"/><path class="h1c3v-b1n"/><path class="k236njbwa"/><path class="a_o8hy1wq"/><path class="iugk-7bxf"/><path class="ot_cmtu_s"/></g>`,
		"fallback": "kineticons:bus",
	});
}

export default Component;
