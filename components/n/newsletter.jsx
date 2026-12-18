import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pg5nzgxkb.css';
import '../../css/p/p94borhsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pg5nzgxkb"/><rect class="p94borhsd"/><line x1="14" x2="17" y1="7" y2="7"/><line x1="14" x2="17" y1="10.5" y2="10.5"/><line x1="6.5" x2="17" y1="14" y2="14"/><line x1="6.5" x2="13" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:newsletter",
	});
}

export default Component;
