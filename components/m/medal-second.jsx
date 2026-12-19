import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uewa6ps_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uewa6ps_b"/>`,
		"fallback": "qingicon:medal-second",
	});
}

export default Component;
