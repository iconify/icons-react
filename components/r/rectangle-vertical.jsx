import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spa2ybb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="spa2ybb_g"/>`,
		"fallback": "nodo:rectangle-vertical",
	});
}

export default Component;
