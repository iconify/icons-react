import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9r90r4hz.css';
import '../../css/e/e50dicd-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u9r90r4hz"/><path class="e50dicd-b"/><line x1="11" x2="16" y1="8" y2="8"/><line x1="11" x2="14" y1="11.5" y2="11.5"/></g>`,
		"fallback": "nodo:script",
	});
}

export default Component;
