import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ery4f2b8i.css';
import '../../css/a/a2ip47biz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ery4f2b8i"/><path class="a2ip47biz"/></g>`,
		"fallback": "kubai-line:message-square-dot",
	});
}

export default Component;
