import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6yre_hdq.css';
import '../../css/o/o87n2gb4b.css';
import '../../css/j/jrqnk1b4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="j6yre_hdq"/><circle class="o87n2gb4b"/><path class="jrqnk1b4c"/></g>`,
		"fallback": "nodo:semicolon",
	});
}

export default Component;
