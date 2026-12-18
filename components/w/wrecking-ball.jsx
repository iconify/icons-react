import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c3aio3bka.css';
import '../../css/d/d7xvtxegn.css';
import '../../css/g/griuh6b0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c3aio3bka"/><line x1="6" x2="16.5" y1="16" y2="3"/><line x1="16.5" x2="16.5" y1="3" y2="11.5"/><circle class="d7xvtxegn"/><path class="griuh6b0h"/></g>`,
		"fallback": "nodo:wrecking-ball",
	});
}

export default Component;
