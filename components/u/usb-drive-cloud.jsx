import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zrizqdbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zrizqdbae"/>`,
		"fallback": "qingicon:usb-drive-cloud",
	});
}

export default Component;
