import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tuafw8bqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tuafw8bqb"/>`,
		"fallback": "qingicon:layout-flow-left",
	});
}

export default Component;
