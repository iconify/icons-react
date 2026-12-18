import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbf9nq7ao.css';
import '../../css/e/eg6hjpd5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bbf9nq7ao"/><line x1="10.5" x2="13.5" y1="20" y2="20"/><path class="eg6hjpd5l"/></g>`,
		"fallback": "nodo:brainstorm",
	});
}

export default Component;
