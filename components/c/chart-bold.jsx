import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypsy0rbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ypsy0rbqi"/>`,
		"fallback": "fmicon:chart-bold",
	});
}

export default Component;
