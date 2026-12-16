import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/mxz99q0le.css';
import '../../css/m/mg9gznb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="mxz99q0le"/><path class="mg9gznb6r wm-a"/></g>`,
		"fallback": "withicons:ladybug-solid",
	});
}

export default Component;
