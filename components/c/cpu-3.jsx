import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oh9nbcb9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oh9nbcb9l"/>`,
		"fallback": "qingicon:cpu-3",
	});
}

export default Component;
