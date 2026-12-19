import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bcr0s7e8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bcr0s7e8c"/>`,
		"fallback": "qingicon:3-hexagons-connect",
	});
}

export default Component;
