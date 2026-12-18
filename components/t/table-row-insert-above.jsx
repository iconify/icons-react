import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hiih1tydy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hiih1tydy"/><line x1="3.5" x2="20.5" y1="15.75" y2="15.75"/><line x1="9.25" x2="9.25" y1="10.5" y2="21"/><line x1="14.75" x2="14.75" y1="10.5" y2="21"/><line x1="12" x2="12" y1="3" y2="8"/><line x1="9.5" x2="14.5" y1="5.5" y2="5.5"/></g>`,
		"fallback": "nodo:table-row-insert-above",
	});
}

export default Component;
