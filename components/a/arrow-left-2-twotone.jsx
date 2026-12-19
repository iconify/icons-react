import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwtkxbc_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwtkxbc_g"/>`,
		"fallback": "fmicon:arrow-left-2-twotone",
	});
}

export default Component;
