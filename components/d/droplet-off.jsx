import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osqdddrpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="osqdddrpx"/>`,
		"fallback": "qingicon:droplet-off",
	});
}

export default Component;
