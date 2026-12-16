import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vx2hsoubl.css';
import '../../css/z/zybyn6bzj.css';
import '../../css/k/kqz1agqyq.css';
import '../../css/z/zi51kubjc.css';
import '../../css/t/t_4nrpl5u.css';
import '../../css/g/gx1l8106r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="vx2hsoubl wm-shadow"/><path class="zybyn6bzj"/><path class="kqz1agqyq"/><path class="zi51kubjc"/><path class="t_4nrpl5u"/><path class="gx1l8106r"/></g>`,
		"fallback": "withicons-retro:fire-extinguisher",
	});
}

export default Component;
