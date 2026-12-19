import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avwtce_mq.css';
import '../../css/s/s_dqcfbkq.css';
import '../../css/f/f8gy95puc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="avwtce_mq"/><path class="s_dqcfbkq"/><path class="f8gy95puc"/></g>`,
		"fallback": "fmicon:document-cloud-bulk",
	});
}

export default Component;
