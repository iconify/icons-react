import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rujds4b3h.css';
import '../../css/o/owc7js_6b.css';
import '../../css/z/z32kjtbax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rujds4b3h"/><line x1="16.243" x2="7.757" y1="7.757" y2="16.243"/><circle class="owc7js_6b"/><circle class="z32kjtbax"/></g>`,
		"fallback": "nodo:stroke-outline",
	});
}

export default Component;
