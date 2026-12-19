import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zhifzy27a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zhifzy27a"/>`,
		"fallback": "fmicon:headphone",
	});
}

export default Component;
