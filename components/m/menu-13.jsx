import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ua__ap3iw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ua__ap3iw"/>`,
		"fallback": "qingicon:menu-13",
	});
}

export default Component;
