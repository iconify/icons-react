import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dfj-8b9ct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dfj-8b9ct"/>`,
		"fallback": "qingicon:folder-open",
	});
}

export default Component;
