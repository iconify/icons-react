import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cs597bbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cs597bbrv"/>`,
		"fallback": "qingicon:chevron-double-left-l",
	});
}

export default Component;
