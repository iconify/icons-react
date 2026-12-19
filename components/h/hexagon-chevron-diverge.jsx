import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vvft2ccty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vvft2ccty"/>`,
		"fallback": "qingicon:hexagon-chevron-diverge",
	});
}

export default Component;
