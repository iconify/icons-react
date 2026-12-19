import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o2ee2c-xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o2ee2c-xo"/>`,
		"fallback": "qingicon:shape-ellipse",
	});
}

export default Component;
