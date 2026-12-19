import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bf0v2hblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bf0v2hblm"/>`,
		"fallback": "qingicon:align-left-simple",
	});
}

export default Component;
