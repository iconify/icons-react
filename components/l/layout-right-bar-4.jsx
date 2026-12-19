import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d__7r-_cz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d__7r-_cz"/>`,
		"fallback": "qingicon:layout-right-bar-4",
	});
}

export default Component;
