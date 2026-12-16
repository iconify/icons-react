import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wf_qy-2ed.css';
import '../../css/x/xsuk5-x8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary wf_qy-2ed"/><path class="primary xsuk5-x8g"/></g>`,
		"fallback": "iconaut:arch-linux-duotone",
	});
}

export default Component;
