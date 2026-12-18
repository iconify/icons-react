import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-7lz5bmz.css';
import '../../css/d/d4a_93cwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t-7lz5bmz"/><line x1="13.5" x2="20.5" y1="5" y2="5"/><line x1="13.5" x2="18" y1="8.5" y2="8.5"/><rect class="d4a_93cwt"/></g>`,
		"fallback": "nodo:skeleton-loader",
	});
}

export default Component;
