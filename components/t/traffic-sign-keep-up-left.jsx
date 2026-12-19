import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgbcw-7za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgbcw-7za"/>`,
		"fallback": "qingicon:traffic-sign-keep-up-left",
	});
}

export default Component;
