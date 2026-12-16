import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/g_u9tqbyj.css';
import '../../css/r/r6_vbibkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="g_u9tqbyj"/><path class="r6_vbibkq wm-a"/></g>`,
		"fallback": "withicons:square-split-horizontal-solid",
	});
}

export default Component;
