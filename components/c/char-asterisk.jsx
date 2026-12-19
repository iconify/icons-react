import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzv0iyi8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzv0iyi8l"/>`,
		"fallback": "qingicon:char-asterisk",
	});
}

export default Component;
