import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6kxe8b5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="v6kxe8b5f"/><line x1="3.5" x2="20.5" y1="12" y2="12"/><line x1="12" x2="12" y1="3.5" y2="20.5"/></g>`,
		"fallback": "nodo:border-all",
	});
}

export default Component;
