import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mufy77v5w.css';
import '../../css/t/tdqx9ubjv.css';
import '../../css/y/y22drkbnl.css';
import '../../css/o/o4_x6ebwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mufy77v5w"/><path class="tdqx9ubjv wm-s"/><path class="y22drkbnl"/><path class="o4_x6ebwp wm-a"/></g>`,
		"fallback": "withicons:whale-duo",
	});
}

export default Component;
