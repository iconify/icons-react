import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q5qo60b5l.css';
import '../../css/s/s6ve_lebn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q5qo60b5l"/><path class="s6ve_lebn"/></g>`,
		"fallback": "iconaut:headlight-low",
	});
}

export default Component;
