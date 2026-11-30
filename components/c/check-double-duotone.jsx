import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tprj1eb7b.css';
import '../../css/f/fo-4-ob9q.css';
import '../../css/u/u-gg4zble.css';
import '../../css/q/q02n-l0zl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tprj1eb7b"/><path class="fo-4-ob9q"/><path class="u-gg4zble"/><path class="q02n-l0zl"/></g>`,
		"fallback": "kineticons:check-double-duotone",
	});
}

export default Component;
