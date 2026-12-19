import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m2st6cb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m2st6cb-f"/>`,
		"fallback": "qingicon:waypoints-2",
	});
}

export default Component;
