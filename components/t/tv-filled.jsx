import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki9ie9kwx.css';
import '../../css/q/q_edk90ms.css';
import '../../css/j/jqzmtrbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ki9ie9kwx"/><path class="q_edk90ms"/><path class="jqzmtrbiw"/></g>`,
		"fallback": "kineticons:tv-filled",
	});
}

export default Component;
