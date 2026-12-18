import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jq-isibhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="4" y2="20"/><path class="jq-isibhg"/><line x1="15" x2="19" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:sort-alpha-descending",
	});
}

export default Component;
