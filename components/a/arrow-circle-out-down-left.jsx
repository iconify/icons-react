import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xh4j--9ok.css';
import '../../css/x/xp9xq-35k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xh4j--9ok"/><line x1="13.5" x2="4" y1="10.5" y2="20"/><path class="xp9xq-35k"/></g>`,
		"fallback": "nodo:arrow-circle-out-down-left",
	});
}

export default Component;
