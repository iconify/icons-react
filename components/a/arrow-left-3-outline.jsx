import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/j/jg3pvabhd.css';
import '../../css/m/ms04kob2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="jg3pvabhd"/><path class="ms04kob2o"/></g>`,
		"fallback": "fmicon:arrow-left-3-outline",
	});
}

export default Component;
