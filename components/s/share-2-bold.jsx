import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzq-g5tny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzq-g5tny"/>`,
		"fallback": "fmicon:share-2-bold",
	});
}

export default Component;
