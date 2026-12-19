import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sze7a36dz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sze7a36dz"/>`,
		"fallback": "qingicon:terminal",
	});
}

export default Component;
