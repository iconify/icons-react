import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qsuv19grq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qsuv19grq"/>`,
		"fallback": "qingicon:wifi-signal-battery",
	});
}

export default Component;
