import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdiesguhg.css';
import '../../css/g/gyndpd1qj.css';
import '../../css/d/drtvz1btn.css';
import '../../css/q/q5oj2rb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vdiesguhg"/><path class="gyndpd1qj"/><circle class="drtvz1btn"/><path class="q5oj2rb6u"/></g>`,
		"fallback": "nodo:user-screen",
	});
}

export default Component;
