import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="8" y1="21" y2="4"/><line x1="21" x2="16" y1="21" y2="4"/><line x1="12" x2="12" y1="4.5" y2="7"/><line x1="12" x2="12" y1="10" y2="13.5"/><line x1="6.5" x2="7.13" y1="20.5" y2="17"/><line x1="10" x2="10.23" y1="20.5" y2="17"/><line x1="14" x2="13.77" y1="20.5" y2="17"/><line x1="17.5" x2="16.87" y1="20.5" y2="17"/></g>`,
		"fallback": "nodo:runway",
	});
}

export default Component;
