import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/g/g0k5_ba-r.css';
import '../../css/w/wrevn6b6g.css';
import '../../css/o/oci_ykbyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="aehrlhbbr"/><path class="g0k5_ba-r"/><path class="wrevn6b6g"/><path class="oci_ykbyh"/></g>`,
		"fallback": "kineticons:speaker-duotone",
	});
}

export default Component;
