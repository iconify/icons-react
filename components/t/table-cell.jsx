import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/a/a1ski-hrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="a1ski-hrs"/><line x1="9" x2="9" y1="3" y2="7"/><line x1="15" x2="15" y1="3" y2="7"/><line x1="9" x2="9" y1="17" y2="21"/><line x1="15" x2="15" y1="17" y2="21"/><line x1="3" x2="7" y1="9" y2="9"/><line x1="3" x2="7" y1="15" y2="15"/><line x1="17" x2="21" y1="9" y2="9"/><line x1="17" x2="21" y1="15" y2="15"/></g>`,
		"fallback": "nodo:table-cell",
	});
}

export default Component;
