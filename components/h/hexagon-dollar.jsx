import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gxe0s3ssd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gxe0s3ssd"/>`,
		"fallback": "qingicon:hexagon-dollar",
	});
}

export default Component;
