import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oqw-4zj_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oqw-4zj_b"/>`,
		"fallback": "biskit:cards",
	});
}

export default Component;
