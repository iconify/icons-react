import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wwi4oh1mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wwi4oh1mf"/>`,
		"fallback": "qingicon:circle-chevron-double-up",
	});
}

export default Component;
