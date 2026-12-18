import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5d2f9bim.css';
import '../../css/q/qeueyxbko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="q5d2f9bim"/><path class="qeueyxbko"/><line x1="10.5" x2="9" y1="7" y2="20"/><line x1="13.5" x2="15" y1="7" y2="20"/></g>`,
		"fallback": "nodo:skirt",
	});
}

export default Component;
