import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwlnbf8ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwlnbf8ev"/>`,
		"fallback": "qingicon:collapse-chevrons-lines-vert",
	});
}

export default Component;
