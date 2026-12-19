import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7h5y1bvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7h5y1bvz"/>`,
		"fallback": "qingicon:chevron-wide-left-l",
	});
}

export default Component;
