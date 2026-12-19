import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jf7y-jb0i.css';
import '../../css/c/cca7nxb6m.css';
import '../../css/a/aporv1bll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jf7y-jb0i"/><path class="cca7nxb6m"/><path class="aporv1bll"/></g>`,
		"fallback": "fmicon:receipt-2-2-bulk",
	});
}

export default Component;
