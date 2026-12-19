import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8wjbje3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8wjbje3x"/>`,
		"fallback": "qingicon:shape-pear",
	});
}

export default Component;
