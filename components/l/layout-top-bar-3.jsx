import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvp944gkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvp944gkx"/>`,
		"fallback": "qingicon:layout-top-bar-3",
	});
}

export default Component;
