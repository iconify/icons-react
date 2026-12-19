import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3qm80bwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3qm80bwh"/>`,
		"fallback": "qingicon:circle-chevron-line-left",
	});
}

export default Component;
