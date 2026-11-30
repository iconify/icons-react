import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uf3h6_bbe.css';
import '../../css/p/p0mxnlb6e.css';
import '../../css/x/xmopbdc-t.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uf3h6_bbe"/><path class="p0mxnlb6e"/><path class="xmopbdc-t"/><path class="tdkluy51h"/></g>`,
		"fallback": "kineticons:flask-round-duotone",
	});
}

export default Component;
