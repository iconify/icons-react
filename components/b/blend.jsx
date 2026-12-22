import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rxqpedcrt.css';
import '../../css/p/pnhfjr38w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="rxqpedcrt"/><path class="pnhfjr38w"/></g>`,
		"fallback": "matita:blend",
	});
}

export default Component;
