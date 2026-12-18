import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f181tqp3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f181tqp3l"/><line x1="10" x2="14" y1="4.5" y2="4.5"/><line x1="10" x2="14" y1="19.5" y2="19.5"/><line x1="3" x2="3" y1="10.5" y2="13.5"/><line x1="21" x2="21" y1="10.5" y2="13.5"/><line x1="7.5" x2="16.5" y1="10" y2="10"/><line x1="7.5" x2="13" y1="14" y2="14"/></g>`,
		"fallback": "nodo:text-snippet",
	});
}

export default Component;
