import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/g/gd3tkudvm.css';
import '../../css/a/av35a1buh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><line x1="6.5" x2="9.5" y1="8.5" y2="8.5"/><path class="gd3tkudvm"/><path class="av35a1buh"/></g>`,
		"fallback": "nodo:kpi",
	});
}

export default Component;
