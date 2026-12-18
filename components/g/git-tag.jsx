import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e00ieabex.css';
import '../../css/p/ph8duvc0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e00ieabex"/><circle class="ph8duvc0t"/><line x1="5.75" x2="8.25" y1="12" y2="12"/><line x1="12.75" x2="15.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:git-tag",
	});
}

export default Component;
