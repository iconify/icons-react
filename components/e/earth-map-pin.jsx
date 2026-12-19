import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sfq1mxd2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sfq1mxd2b"/>`,
		"fallback": "qingicon:earth-map-pin",
	});
}

export default Component;
