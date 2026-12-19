import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c91pmzz8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c91pmzz8v"/>`,
		"fallback": "qingicon:chart-line-bar-no-axes",
	});
}

export default Component;
