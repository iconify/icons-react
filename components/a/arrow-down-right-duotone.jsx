import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d7d4yqbll.css';
import '../../css/g/gwh0254tr.css';
import '../../css/u/u_9s0ebsj.css';
import '../../css/m/m_ucj_dkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d7d4yqbll"/><path class="gwh0254tr"/><path class="u_9s0ebsj"/><path class="m_ucj_dkt"/></g>`,
		"fallback": "kineticons:arrow-down-right-duotone",
	});
}

export default Component;
