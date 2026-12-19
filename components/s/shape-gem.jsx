import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pp5p-ubxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pp5p-ubxr"/>`,
		"fallback": "qingicon:shape-gem",
	});
}

export default Component;
