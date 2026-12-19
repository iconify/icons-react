import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jlhh6zy1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jlhh6zy1e"/>`,
		"fallback": "qingicon:rectangle-code",
	});
}

export default Component;
