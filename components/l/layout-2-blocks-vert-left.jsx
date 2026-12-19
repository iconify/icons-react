import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fn9900pcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fn9900pcf"/>`,
		"fallback": "qingicon:layout-2-blocks-vert-left",
	});
}

export default Component;
