import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b6f24xbuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="b6f24xbuw"/>`,
		"fallback": "nodo:circle",
	});
}

export default Component;
