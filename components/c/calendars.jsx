import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4541dbkz.css';
import '../../css/b/bagxeebke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y4541dbkz"/><line x1="3" x2="17" y1="12.5" y2="12.5"/><line x1="7" x2="7" y1="7" y2="10"/><line x1="13" x2="13" y1="7" y2="10"/><path class="bagxeebke"/></g>`,
		"fallback": "nodo:calendars",
	});
}

export default Component;
