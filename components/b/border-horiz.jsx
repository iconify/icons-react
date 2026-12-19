import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bglt3-brn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bglt3-brn"/>`,
		"fallback": "qingicon:border-horiz",
	});
}

export default Component;
