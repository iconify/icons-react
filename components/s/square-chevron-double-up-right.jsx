import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/syw-ptbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="syw-ptbyf"/>`,
		"fallback": "qingicon:square-chevron-double-up-right",
	});
}

export default Component;
