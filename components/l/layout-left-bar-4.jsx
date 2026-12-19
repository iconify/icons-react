import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/see4kf3pn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="see4kf3pn"/>`,
		"fallback": "qingicon:layout-left-bar-4",
	});
}

export default Component;
