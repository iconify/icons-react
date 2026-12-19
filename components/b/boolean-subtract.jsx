import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n6k9lj4ki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n6k9lj4ki"/>`,
		"fallback": "qingicon:boolean-subtract",
	});
}

export default Component;
