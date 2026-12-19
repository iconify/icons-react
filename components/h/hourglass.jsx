import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwy0ezbul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwy0ezbul"/>`,
		"fallback": "qingicon:hourglass",
	});
}

export default Component;
