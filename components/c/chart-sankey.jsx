import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l33-m0dgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l33-m0dgb"/>`,
		"fallback": "qingicon:chart-sankey",
	});
}

export default Component;
