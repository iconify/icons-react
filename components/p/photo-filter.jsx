import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q3iyseb4z.css';
import '../../css/q/q4j34qtyt.css';
import '../../css/l/lrvazm3gp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q3iyseb4z"/><circle class="q4j34qtyt"/><circle class="lrvazm3gp"/></g>`,
		"fallback": "nodo:photo-filter",
	});
}

export default Component;
