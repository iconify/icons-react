import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/efki_6bpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="efki_6bpi"/>`,
		"fallback": "fmicon:sms-bold",
	});
}

export default Component;
