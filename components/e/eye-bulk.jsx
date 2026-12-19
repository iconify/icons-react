import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qoj2n00gx.css';
import '../../css/h/hnggdwb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qoj2n00gx"/><path class="hnggdwb2f"/></g>`,
		"fallback": "fmicon:eye-bulk",
	});
}

export default Component;
