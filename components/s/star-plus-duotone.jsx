import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yyfu13bkn.css';
import '../../css/g/g_4d_1o-q.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/e/e68h271iz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yyfu13bkn"/><path class="g_4d_1o-q"/><path class="okp7pp4nk"/><path class="e68h271iz"/></g>`,
		"fallback": "kineticons:star-plus-duotone",
	});
}

export default Component;
