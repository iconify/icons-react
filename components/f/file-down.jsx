import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/giuykuf0v.css';
import '../../css/j/jee5rodqv.css';
import '../../css/y/y0-od-yav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="giuykuf0v"/><path class="jee5rodqv"/><path class="y0-od-yav"/></g>`,
		"fallback": "matita:file-down",
	});
}

export default Component;
