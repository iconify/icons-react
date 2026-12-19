import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pt9b29o6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pt9b29o6q"/>`,
		"fallback": "qingicon:sd",
	});
}

export default Component;
