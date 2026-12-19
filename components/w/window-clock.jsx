import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmgf5hbww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmgf5hbww"/>`,
		"fallback": "qingicon:window-clock",
	});
}

export default Component;
