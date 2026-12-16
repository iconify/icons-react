import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/c_cqn_b7z.css';
import '../../css/m/m5a7-n79k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="c_cqn_b7z wm-k"/><path class="m5a7-n79k wm-a"/></g>`,
		"fallback": "withicons:panel-left-gloss",
	});
}

export default Component;
