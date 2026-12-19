import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d87ma3bew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d87ma3bew"/>`,
		"fallback": "qingicon:3-circles-connect-3",
	});
}

export default Component;
