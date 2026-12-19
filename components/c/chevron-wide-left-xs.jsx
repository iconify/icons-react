import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mah1fmdjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mah1fmdjf"/>`,
		"fallback": "qingicon:chevron-wide-left-xs",
	});
}

export default Component;
