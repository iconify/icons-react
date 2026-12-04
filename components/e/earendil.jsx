import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vh_z95b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vh_z95b4j"/>`,
		"fallback": "thesvg-color:earendil",
	});
}

export default Component;
