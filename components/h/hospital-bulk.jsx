import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h5ya-fu3h.css';
import '../../css/h/h0kjl0b7s.css';
import '../../css/x/xgchl40vm.css';
import '../../css/t/tkbb1pbqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h5ya-fu3h"/><path class="h0kjl0b7s"/><path class="xgchl40vm"/><path class="tkbb1pbqv"/></g>`,
		"fallback": "fmicon:hospital-bulk",
	});
}

export default Component;
