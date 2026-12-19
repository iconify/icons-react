import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/agyi8q74u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="agyi8q74u"/>`,
		"fallback": "qingicon:scan-close",
	});
}

export default Component;
