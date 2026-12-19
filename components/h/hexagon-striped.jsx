import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pv21yrb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pv21yrb5b"/>`,
		"fallback": "qingicon:hexagon-striped",
	});
}

export default Component;
