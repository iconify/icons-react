import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pbix451iw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5" y2="5"/><line x1="3.5" x2="14" y1="10.5" y2="10.5"/><path class="pbix451iw"/></g>`,
		"fallback": "nodo:lint",
	});
}

export default Component;
