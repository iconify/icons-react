import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnsg5cb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnsg5cb3x"/>`,
		"fallback": "qingicon:inbox-plus",
	});
}

export default Component;
