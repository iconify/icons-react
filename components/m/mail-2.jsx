import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wnvww8bhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wnvww8bhn"/>`,
		"fallback": "qingicon:mail-2",
	});
}

export default Component;
