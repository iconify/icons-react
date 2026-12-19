import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lrq8nkbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lrq8nkbbh"/>`,
		"fallback": "fmicon:export-4-bold",
	});
}

export default Component;
