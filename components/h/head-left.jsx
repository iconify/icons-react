import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ehon0wb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ehon0wb3h"/>`,
		"fallback": "qingicon:head-left",
	});
}

export default Component;
