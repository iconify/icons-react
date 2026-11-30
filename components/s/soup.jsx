import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wk_udey_r.css';
import '../../css/s/svr84pbzt.css';
import '../../css/p/p3jgb49db.css';
import '../../css/n/ntqzxok5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wk_udey_r"/><path class="svr84pbzt"/><path class="p3jgb49db"/><path class="ntqzxok5v"/></g>`,
		"fallback": "kubai-line:soup",
	});
}

export default Component;
