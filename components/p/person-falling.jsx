import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1v953rtd.css';
import '../../css/g/gfht_jljd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b1v953rtd"/><path class="gfht_jljd"/><line x1="3" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:person-falling",
	});
}

export default Component;
