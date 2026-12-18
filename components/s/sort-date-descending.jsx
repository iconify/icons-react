import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-ui_lbqu.css';
import '../../css/a/a8350f9ri.css';
import '../../css/s/sqj9mwnfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="4" y2="20"/><path class="g-ui_lbqu"/><rect class="a8350f9ri"/><line x1="12" x2="21" y1="10.5" y2="10.5"/><line x1="15" x2="15" y1="5" y2="8"/><line x1="18" x2="18" y1="5" y2="8"/><circle class="sqj9mwnfj"/></g>`,
		"fallback": "nodo:sort-date-descending",
	});
}

export default Component;
