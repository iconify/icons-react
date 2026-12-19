import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdh9cibse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdh9cibse"/>`,
		"fallback": "qingicon:clock-refresh-ccw",
	});
}

export default Component;
