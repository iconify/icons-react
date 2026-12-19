import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dobwer0id.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dobwer0id"/>`,
		"fallback": "qingicon:heading-1",
	});
}

export default Component;
