import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w70qqt9ud.css';
import '../../css/a/au-0zjd_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w70qqt9ud"/><line x1="3" x2="8.5" y1="14.5" y2="14.5"/><rect class="au-0zjd_v"/><line x1="15.5" x2="21" y1="14.5" y2="14.5"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:submarine-cable",
	});
}

export default Component;
