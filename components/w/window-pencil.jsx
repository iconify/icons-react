import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tunc4tcyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tunc4tcyr"/>`,
		"fallback": "qingicon:window-pencil",
	});
}

export default Component;
