import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jvy2rwbfh.css';
import '../../css/s/s7gdycc8o.css';
import '../../css/m/mdkhxrujn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jvy2rwbfh"/><path class="s7gdycc8o"/><path class="mdkhxrujn"/></g>`,
		"fallback": "kubai-line:suitcase-rolling",
	});
}

export default Component;
