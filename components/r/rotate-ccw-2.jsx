import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e79pebcnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e79pebcnv"/>`,
		"fallback": "qingicon:rotate-ccw-2",
	});
}

export default Component;
