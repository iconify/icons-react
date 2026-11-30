import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/evso_3bzt.css';
import '../../css/k/k3h2hmijl.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="evso_3bzt"/><path class="k3h2hmijl"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-arrow-down-right",
	});
}

export default Component;
