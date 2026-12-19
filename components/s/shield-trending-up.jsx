import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzsv3uk2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzsv3uk2w"/>`,
		"fallback": "qingicon:shield-trending-up",
	});
}

export default Component;
