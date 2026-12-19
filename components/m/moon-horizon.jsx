import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c76w36bps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c76w36bps"/>`,
		"fallback": "qingicon:moon-horizon",
	});
}

export default Component;
