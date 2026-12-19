import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gfqrjmb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gfqrjmb9z"/>`,
		"fallback": "fmicon:direct-up-twotone",
	});
}

export default Component;
