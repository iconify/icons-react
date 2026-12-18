import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqcdqtssp.css';
import '../../css/t/tycno76xu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqcdqtssp"/><path class="tycno76xu"/></g>`,
		"fallback": "nodo:speedboat",
	});
}

export default Component;
