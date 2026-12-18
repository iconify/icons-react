import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_0wi7bri.css';
import '../../css/y/ylvy17a9j.css';
import '../../css/s/sz7h-gbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f_0wi7bri"/><rect class="ylvy17a9j"/><line x1="12.5" x2="11" y1="11" y2="6.5"/><circle class="sz7h-gbvh"/><line x1="3.25" x2="2.75" y1="18.75" y2="20.75"/><line x1="5.5" x2="5.5" y1="19.5" y2="21.25"/><line x1="15.5" x2="15.5" y1="11" y2="16"/></g>`,
		"fallback": "nodo:angle-grinder",
	});
}

export default Component;
