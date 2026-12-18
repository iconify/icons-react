import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bs1ewrbno.css';
import '../../css/j/je8e-gb-u.css';
import '../../css/p/pl31c4pza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bs1ewrbno"/><line x1="12" x2="12" y1="8.5" y2="10.5"/><rect class="je8e-gb-u"/><path class="pl31c4pza"/><line x1="12" x2="12" y1="13.5" y2="16"/></g>`,
		"fallback": "nodo:electric-toothbrush",
	});
}

export default Component;
