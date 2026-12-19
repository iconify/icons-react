import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhk4hn2ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhk4hn2ud"/>`,
		"fallback": "qingicon:sun-6",
	});
}

export default Component;
