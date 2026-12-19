import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbgx8gbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pbgx8gbnx"/>`,
		"fallback": "qingicon:home-roof-asterisk",
	});
}

export default Component;
