import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i-3l4zb7m.css';
import '../../css/f/f8102rb4e.css';
import '../../css/g/g8jguio3c.css';
import '../../css/t/txyo9db-q.css';
import '../../css/a/a90_5ibsa.css';

const viewBox = {"width":21,"height":21};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i-3l4zb7m"/><path class="f8102rb4e"/><path class="g8jguio3c"/><path class="txyo9db-q"/><path class="a90_5ibsa"/>`,
		"fallback": "thesvg-color:logbrew",
	});
}

export default Component;
