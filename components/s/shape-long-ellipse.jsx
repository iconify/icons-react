import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ovkbj9brm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ovkbj9brm"/>`,
		"fallback": "qingicon:shape-long-ellipse",
	});
}

export default Component;
