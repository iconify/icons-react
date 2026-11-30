import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cte54ob6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cte54ob6k"/>`,
		"fallback": "kineticons:sailsjs-logo",
	});
}

export default Component;
