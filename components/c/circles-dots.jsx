import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qta15pexq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qta15pexq"/>`,
		"fallback": "tabler:circles-dots",
	});
}

export default Component;
