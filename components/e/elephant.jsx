import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/ruyq27l1r.css';
import '../../css/h/h_6f3e75s.css';
import '../../css/p/prkhgnh_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ruyq27l1r"/><path class="h_6f3e75s"/><path class="prkhgnh_q"/></g>`,
		"fallback": "withicons-bauhaus:elephant",
	});
}

export default Component;
