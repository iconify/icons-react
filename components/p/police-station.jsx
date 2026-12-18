import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_o20688x.css';
import '../../css/a/abox5ub9w.css';
import '../../css/e/e68qocbbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a_o20688x"/><line x1="3.5" x2="20.5" y1="21" y2="21"/><path class="abox5ub9w"/><line x1="6.75" x2="7.75" y1="4.25" y2="5.25"/><line x1="17.25" x2="16.25" y1="4.25" y2="5.25"/><path class="e68qocbbm"/></g>`,
		"fallback": "nodo:police-station",
	});
}

export default Component;
