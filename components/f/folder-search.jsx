import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vrt1nyb1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vrt1nyb1i"/>`,
		"fallback": "qingicon:folder-search",
	});
}

export default Component;
