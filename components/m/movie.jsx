import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qb0u83bom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qb0u83bom"/>`,
		"fallback": "qingicon:movie",
	});
}

export default Component;
