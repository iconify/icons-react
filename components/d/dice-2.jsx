import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k6mr10_ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k6mr10_ck"/>`,
		"fallback": "qingicon:dice-2",
	});
}

export default Component;
