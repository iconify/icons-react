import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p1sb87iok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p1sb87iok"/>`,
		"fallback": "qingicon:chart-bar-fat-no-axes",
	});
}

export default Component;
