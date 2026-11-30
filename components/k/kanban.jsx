import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s_qnepbtm.css';
import '../../css/j/j3ato-bxi.css';
import '../../css/d/ds_qvubnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s_qnepbtm"/><path class="j3ato-bxi"/><path class="ds_qvubnl"/></g>`,
		"fallback": "kineticons:kanban",
	});
}

export default Component;
