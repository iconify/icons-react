import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2dbp9fio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d2dbp9fio"/><line x1="7.5" x2="8.5" y1="5.5" y2="6.5"/><line x1="11" x2="12" y1="9" y2="10"/><line x1="14.5" x2="15.5" y1="12.5" y2="13.5"/><line x1="18" x2="19" y1="16" y2="17"/></g>`,
		"fallback": "nodo:chart-burndown",
	});
}

export default Component;
