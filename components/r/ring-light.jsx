import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q3yw474vm.css';
import '../../css/s/sz-8habuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q3yw474vm"/><rect class="sz-8habuq"/><line x1="12" x2="12" y1="17.25" y2="21"/><line x1="8.5" x2="15.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:ring-light",
	});
}

export default Component;
