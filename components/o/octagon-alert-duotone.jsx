import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/djvn2lbsp.css';
import '../../css/t/t9vny28ww.css';
import '../../css/p/pfpu_3ppl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="djvn2lbsp"/><path class="t9vny28ww"/><path class="pfpu_3ppl"/><path class="djvn2lbsp"/></g>`,
		"fallback": "kineticons:octagon-alert-duotone",
	});
}

export default Component;
