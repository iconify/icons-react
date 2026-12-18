import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8c81wbfc.css';
import '../../css/e/e5zoofbil.css';
import '../../css/a/ayxn8vbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l8c81wbfc"/><line x1="5.75" x2="18.25" y1="10.5" y2="10.5"/><rect class="e5zoofbil"/><rect class="ayxn8vbqc"/></g>`,
		"fallback": "nodo:power-rack",
	});
}

export default Component;
