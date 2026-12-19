import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/od3v9abrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="od3v9abrf"/>`,
		"fallback": "qingicon:boolean-merge",
	});
}

export default Component;
