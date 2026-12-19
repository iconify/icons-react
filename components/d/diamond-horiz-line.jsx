import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sizpfin9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sizpfin9s"/>`,
		"fallback": "qingicon:diamond-horiz-line",
	});
}

export default Component;
