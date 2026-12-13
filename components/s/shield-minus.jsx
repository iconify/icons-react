import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qmy4bmb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qmy4bmb0h"/>`,
		"fallback": "meteor-icons:shield-minus",
	});
}

export default Component;
