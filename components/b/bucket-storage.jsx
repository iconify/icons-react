import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yfj9p5bxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yfj9p5bxl"/>`,
		"fallback": "qingicon:bucket-storage",
	});
}

export default Component;
