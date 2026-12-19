import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aae2e63iz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aae2e63iz"/>`,
		"fallback": "qingicon:uikit-checkbox",
	});
}

export default Component;
