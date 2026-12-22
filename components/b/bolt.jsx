import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x9oox8bbb.css';
import '../../css/x/x997rbc4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x9oox8bbb"/><path class="x997rbc4h"/></g>`,
		"fallback": "matita:bolt",
	});
}

export default Component;
