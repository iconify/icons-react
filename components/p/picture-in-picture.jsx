import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jge5ffb2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jge5ffb2l"/>`,
		"fallback": "qingicon:picture-in-picture",
	});
}

export default Component;
