import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d0_dalq6s.css';
import '../../css/l/lwz3h7bih.css';
import '../../css/r/rpryogb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d0_dalq6s"/><path class="lwz3h7bih"/><path class="rpryogb2j"/></g>`,
		"fallback": "fmicon:message-question-bulk",
	});
}

export default Component;
