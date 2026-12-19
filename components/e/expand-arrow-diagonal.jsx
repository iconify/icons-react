import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xczd5n4jw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xczd5n4jw"/>`,
		"fallback": "qingicon:expand-arrow-diagonal",
	});
}

export default Component;
