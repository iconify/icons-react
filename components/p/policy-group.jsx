import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpij8fbac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vpij8fbac"/>`,
		"fallback": "qingicon:policy-group",
	});
}

export default Component;
