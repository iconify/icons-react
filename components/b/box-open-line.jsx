import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mp7e44uhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mp7e44uhb"/>`,
		"fallback": "qingicon:box-open-line",
	});
}

export default Component;
