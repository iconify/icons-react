import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mw3t2tbzh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mw3t2tbzh"/>`,
		"fallback": "qingicon:hexagon-nested-link-dot",
	});
}

export default Component;
