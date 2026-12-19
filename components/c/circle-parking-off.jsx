import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/auqwl9pap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="auqwl9pap"/>`,
		"fallback": "qingicon:circle-parking-off",
	});
}

export default Component;
