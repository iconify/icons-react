import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xxq4hbwpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xxq4hbwpt"/>`,
		"fallback": "qingicon:shield-asterisk-corner",
	});
}

export default Component;
