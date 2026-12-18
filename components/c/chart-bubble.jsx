import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/f/fp0mh1bzu.css';
import '../../css/y/ymwkalb4v.css';
import '../../css/b/bjwvwpwul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xc-pvggcc"/><path class="fp0mh1bzu"/><path class="ymwkalb4v"/><path class="bjwvwpwul"/></g>`,
		"fallback": "kubai-line:chart-bubble",
	});
}

export default Component;
