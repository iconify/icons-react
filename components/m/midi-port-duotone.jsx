import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/d/d_zw_fy9l.css';
import '../../css/f/fdbvvgb6z.css';
import '../../css/r/rvtuvmt4n.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/u/uo_t3hg_y.css';
import '../../css/t/to-g7feek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="d_zw_fy9l"/><path class="fdbvvgb6z"/><path class="rvtuvmt4n"/><path class="y6e3kecwn"/><path class="uo_t3hg_y"/><path class="to-g7feek"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:midi-port-duotone",
	});
}

export default Component;
