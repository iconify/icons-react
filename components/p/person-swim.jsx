import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xqag0-b1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xqag0-b1b"/>`,
		"fallback": "qingicon:person-swim",
	});
}

export default Component;
