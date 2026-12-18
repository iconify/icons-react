import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/redt7zt5v.css';
import '../../css/w/w4j-jn55o.css';
import '../../css/l/ls1bkwblp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="redt7zt5v"/><circle class="w4j-jn55o"/><path class="ls1bkwblp"/><line x1="5.5" x2="12.5" y1="16" y2="9"/><line x1="9" x2="18.5" y1="21" y2="11.5"/></g>`,
		"fallback": "nodo:gift-wrap",
	});
}

export default Component;
