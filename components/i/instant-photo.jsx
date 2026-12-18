import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ehe-29bek.css';
import '../../css/x/xyut9u71m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ehe-29bek"/><rect class="xyut9u71m"/><line x1="9.5" x2="14.5" y1="18.25" y2="18.25"/></g>`,
		"fallback": "nodo:instant-photo",
	});
}

export default Component;
