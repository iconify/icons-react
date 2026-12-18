import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhuwr66in.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qhuwr66in"/><line x1="12.75" x2="15.25" y1="7" y2="7"/><line x1="13.5" x2="15.25" y1="10.5" y2="10.5"/><line x1="8.75" x2="15.25" y1="14" y2="14"/></g>`,
		"fallback": "nodo:graduated-cylinder",
	});
}

export default Component;
