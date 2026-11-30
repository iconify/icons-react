import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ma7hprb4n.css';
import '../../css/q/q7avulbtu.css';
import '../../css/v/vrd3p_b8g.css';
import '../../css/d/d5ahi1b_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ma7hprb4n"/><path class="q7avulbtu"/><path class="ma7hprb4n"/><path class="q7avulbtu"/><path class="vrd3p_b8g"/><path class="d5ahi1b_n"/></g>`,
		"fallback": "kineticons:voices-duotone",
	});
}

export default Component;
