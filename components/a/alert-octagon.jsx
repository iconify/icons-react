import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aovzhq1id.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aovzhq1id"/><line x1="12" x2="12" y1="7.5" y2="12.5"/><circle class="u-h1a0bzr"/></g>`,
		"fallback": "nodo:alert-octagon",
	});
}

export default Component;
