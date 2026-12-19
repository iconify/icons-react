import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mth-a2b4p.css';
import '../../css/u/uul5lobil.css';
import '../../css/q/q9e5kygob.css';
import '../../css/k/kcuxw-eml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mth-a2b4p"/><path class="uul5lobil"/><path class="q9e5kygob"/><path class="kcuxw-eml"/></g>`,
		"fallback": "fmicon:chart-4-bold",
	});
}

export default Component;
