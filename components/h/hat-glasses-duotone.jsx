import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/m_dsl4bzz.css';
import '../../css/u/u380obcxu.css';
import '../../css/k/k187sabpz.css';
import '../../css/q/quqxx_bvb.css';
import '../../css/q/qflh5uanp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="m_dsl4bzz"/><path class="u380obcxu"/><path class="k187sabpz"/><path class="quqxx_bvb"/><path class="qflh5uanp"/></g>`,
		"fallback": "kineticons:hat-glasses-duotone",
	});
}

export default Component;
