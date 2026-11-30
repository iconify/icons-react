import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/p/p3-ghccff.css';
import '../../css/j/jmvoblbxr.css';
import '../../css/u/ub1mcfbjy.css';
import '../../css/k/kz82t0nla.css';
import '../../css/w/wuu7accch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="t_v7y5b8c"/><path class="p3-ghccff"/><path class="jmvoblbxr"/><path class="ub1mcfbjy"/><path class="kz82t0nla"/><path class="wuu7accch"/></g>`,
		"fallback": "kineticons:layout-list-duotone",
	});
}

export default Component;
