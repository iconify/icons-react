import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dvdy91b9l.css';
import '../../css/f/fh5mj4u8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dvdy91b9l"/><path class="fh5mj4u8q"/>`,
		"fallback": "pikaicons:log-out-right-duo-solid",
	});
}

export default Component;
