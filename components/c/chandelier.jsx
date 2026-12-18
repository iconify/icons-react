import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fp8k63d9z.css';
import '../../css/b/bmzkkebpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="9.5" x2="14.5" y1="3" y2="3"/><line x1="12" x2="12" y1="3" y2="12"/><path class="fp8k63d9z"/><line x1="4" x2="4" y1="11.5" y2="10"/><line x1="20" x2="20" y1="11.5" y2="10"/><line x1="8.25" x2="8.25" y1="15.75" y2="10"/><line x1="15.75" x2="15.75" y1="15.75" y2="10"/><path class="bmzkkebpa"/></g>`,
		"fallback": "nodo:chandelier",
	});
}

export default Component;
