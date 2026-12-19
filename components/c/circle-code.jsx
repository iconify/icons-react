import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gw094l2zx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gw094l2zx"/>`,
		"fallback": "qingicon:circle-code",
	});
}

export default Component;
