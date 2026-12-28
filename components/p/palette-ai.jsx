import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oo1xe0b5d.css';
import '../../css/j/juw7pl-xt.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oo1xe0b5d"/><path class="juw7pl-xt"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:palette-ai",
	});
}

export default Component;
