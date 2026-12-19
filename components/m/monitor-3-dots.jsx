import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sxgg1tblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sxgg1tblw"/>`,
		"fallback": "qingicon:monitor-3-dots",
	});
}

export default Component;
