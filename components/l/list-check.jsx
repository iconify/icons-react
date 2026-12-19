import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwve1vbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwve1vbqj"/>`,
		"fallback": "qingicon:list-check",
	});
}

export default Component;
