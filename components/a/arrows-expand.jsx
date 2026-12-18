import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-0w7abnw.css';
import '../../css/x/x9c0cgb-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="14" x2="20" y1="10" y2="4"/><path class="b-0w7abnw"/><line x1="10" x2="4" y1="14" y2="20"/><path class="x9c0cgb-e"/></g>`,
		"fallback": "nodo:arrows-expand",
	});
}

export default Component;
