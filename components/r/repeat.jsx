import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nsg93kqph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nsg93kqph"/>`,
		"fallback": "qingicon:repeat",
	});
}

export default Component;
