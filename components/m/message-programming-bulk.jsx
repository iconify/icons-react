import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_gvkxb9b.css';
import '../../css/r/ru7br-bng.css';
import '../../css/e/epxsaqbmt.css';
import '../../css/g/gpz7hmiqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_gvkxb9b"/><path class="ru7br-bng"/><path class="epxsaqbmt"/><path class="gpz7hmiqf"/></g>`,
		"fallback": "fmicon:message-programming-bulk",
	});
}

export default Component;
