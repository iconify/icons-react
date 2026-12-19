import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/plu8-gb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="plu8-gb4l"/>`,
		"fallback": "qingicon:square-element-vert-tr",
	});
}

export default Component;
