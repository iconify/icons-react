import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vj-7lcbqf.css';
import '../../css/b/buuliwbmt.css';
import '../../css/p/pflzjj0hj.css';
import '../../css/o/okgf-sbcd.css';
import '../../css/m/m9av5nbxa.css';
import '../../css/r/rox-7s7ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vj-7lcbqf wm-k"/><path class="buuliwbmt wm-k"/><path class="pflzjj0hj wm-k"/><path class="okgf-sbcd wm-a"/><path class="m9av5nbxa wm-a"/><path class="rox-7s7ej wm-a"/></g>`,
		"fallback": "withicons-anime:list-start",
	});
}

export default Component;
