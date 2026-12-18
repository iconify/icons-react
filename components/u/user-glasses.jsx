import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j192v50xi.css';
import '../../css/o/o4dnxbbvm.css';
import '../../css/x/xv5udabog.css';
import '../../css/j/jp6xyabyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j192v50xi"/><circle class="o4dnxbbvm"/><circle class="xv5udabog"/><line x1="11" x2="13" y1="9.25" y2="9.25"/><path class="jp6xyabyy"/></g>`,
		"fallback": "nodo:user-glasses",
	});
}

export default Component;
