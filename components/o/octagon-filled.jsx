import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gzu2j9bme.css';
import '../../css/l/lamssnihi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gzu2j9bme"/><path class="lamssnihi"/></g>`,
		"fallback": "kineticons:octagon-filled",
	});
}

export default Component;
