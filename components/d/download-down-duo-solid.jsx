import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oqwyklzwa.css';
import '../../css/b/b8zwt9lly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oqwyklzwa"/><path class="b8zwt9lly"/>`,
		"fallback": "pikaicons:download-down-duo-solid",
	});
}

export default Component;
