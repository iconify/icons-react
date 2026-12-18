import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/i/i6-nagiwm.css';
import '../../css/a/a2aokvb2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e9-7-8-2z"/><path class="i6-nagiwm"/><path class="a2aokvb2e"/></g>`,
		"fallback": "nodo:yoga",
	});
}

export default Component;
