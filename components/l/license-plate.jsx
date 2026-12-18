import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebpr96rdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ebpr96rdy"/><line x1="6.75" x2="6.75" y1="6.5" y2="17.5"/><line x1="9.75" x2="13" y1="12" y2="12"/><line x1="15" x2="18.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:license-plate",
	});
}

export default Component;
