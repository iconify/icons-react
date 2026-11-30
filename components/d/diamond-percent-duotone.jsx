import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t90sabc9r.css';
import '../../css/a/a_3i_qpow.css';
import '../../css/y/yw01_kqik.css';
import '../../css/g/gijwhjpym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t90sabc9r"/><path class="t90sabc9r"/><path class="a_3i_qpow"/><path class="yw01_kqik"/><path class="gijwhjpym"/></g>`,
		"fallback": "kineticons:diamond-percent-duotone",
	});
}

export default Component;
