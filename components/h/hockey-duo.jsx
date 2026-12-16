import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kjv363bxm.css';
import '../../css/h/h6w0pn-aw.css';
import '../../css/n/norh3vttk.css';
import '../../css/r/rwka16bzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kjv363bxm wm-k"/><path class="h6w0pn-aw wm-a"/><path class="norh3vttk wm-k"/><path class="rwka16bzg wm-a"/></g>`,
		"fallback": "withicons:hockey-duo",
	});
}

export default Component;
