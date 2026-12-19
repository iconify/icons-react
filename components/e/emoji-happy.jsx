import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wkrns0b8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wkrns0b8c"/>`,
		"fallback": "qingicon:emoji-happy",
	});
}

export default Component;
