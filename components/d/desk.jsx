import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqgqrbc1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="8" y2="8"/><line x1="5" x2="5" y1="8" y2="20.5"/><path class="gqgqrbc1s"/><line x1="13" x2="19.5" y1="12.25" y2="12.25"/><line x1="13" x2="19.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:desk",
	});
}

export default Component;
