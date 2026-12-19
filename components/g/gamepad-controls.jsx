import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vc2xj4a-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vc2xj4a-o"/>`,
		"fallback": "qingicon:gamepad-controls",
	});
}

export default Component;
