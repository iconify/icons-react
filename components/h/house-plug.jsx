import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ylrmp3b-l.css';
import '../../css/f/f1t2ze0jc.css';
import '../../css/o/o6jfyzpxm.css';
import '../../css/f/fz04ghbpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ylrmp3b-l"/><path class="f1t2ze0jc"/><path class="o6jfyzpxm"/><path class="fz04ghbpm"/></g>`,
		"fallback": "kineticons:house-plug",
	});
}

export default Component;
