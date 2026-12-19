import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m36mkzc3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m36mkzc3a"/>`,
		"fallback": "qingicon:collapse-arrows-line-horiz",
	});
}

export default Component;
