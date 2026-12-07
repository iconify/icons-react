import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kg9x0evnq.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kg9x0evnq"/>`,
		"fallback": "pinhead:pen-with-line",
	});
}

export default Component;
