import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jevs0zbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jevs0zbls"/>`,
		"fallback": "qingicon:contrast-2",
	});
}

export default Component;
