import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j6f9iibde.css';
import '../../css/u/uo9xd-8hq.css';
import '../../css/o/o2tn5-beo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="j6f9iibde"/><path class="uo9xd-8hq"/><path class="o2tn5-beo"/></g>`,
		"fallback": "matita:message-square-code",
	});
}

export default Component;
