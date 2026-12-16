import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_ohvxb4a.css';
import '../../css/t/t90q_ufbw.css';
import '../../css/d/du_-osbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a_ohvxb4a wm-k"/><path class="t90q_ufbw"/><path class="du_-osbpd wm-a"/></g>`,
		"fallback": "withicons:hotel",
	});
}

export default Component;
