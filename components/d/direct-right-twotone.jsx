import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ar9tysbgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ar9tysbgz"/>`,
		"fallback": "fmicon:direct-right-twotone",
	});
}

export default Component;
