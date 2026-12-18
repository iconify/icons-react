import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dvdy91b9l.css';
import '../../css/z/zj6qj7blx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dvdy91b9l"/><path class="zj6qj7blx"/>`,
		"fallback": "pikaicons:log-in-right-duo-solid",
	});
}

export default Component;
