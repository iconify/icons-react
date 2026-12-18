import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8zwt9lly.css';
import '../../css/o/oy4xfud3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b8zwt9lly"/><path class="oy4xfud3b"/>`,
		"fallback": "pikaicons:download-down-solid",
	});
}

export default Component;
