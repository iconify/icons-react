import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qeqfxg4zq.css';
import '../../css/k/ktq6hup5k.css';
import '../../css/v/vs697jb-y.css';
import '../../css/n/nxpq_7bem.css';
import '../../css/q/qo4nr359x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qeqfxg4zq wm-shadow"/><path class="ktq6hup5k wm-shadow"/><path class="vs697jb-y"/><path class="nxpq_7bem"/><path class="qo4nr359x"/></g>`,
		"fallback": "withicons-brutal:mehndi-hand",
	});
}

export default Component;
