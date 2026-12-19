import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oirem8biw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oirem8biw"/>`,
		"fallback": "qingicon:chevron-wide-left-s",
	});
}

export default Component;
