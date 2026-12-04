import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yz6qji_dm.css';

const viewBox = {"width":256,"height":27};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yz6qji_dm"/>`,
		"fallback": "thesvg-color:aston-martin-lagonda",
	});
}

export default Component;
