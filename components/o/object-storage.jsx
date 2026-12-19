import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dd_6u9bgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dd_6u9bgj"/>`,
		"fallback": "qingicon:object-storage",
	});
}

export default Component;
