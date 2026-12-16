import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hvysp5b1o.css';
import '../../css/d/dlm4yjbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="hvysp5b1o"/><path class="dlm4yjbji wm-a"/></g>`,
		"fallback": "withicons:layout-panel-left-solid",
	});
}

export default Component;
