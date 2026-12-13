import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma-xjbbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma-xjbbmu primary"/>`,
		"fallback": "iconaut:sketch-app-duotone",
	});
}

export default Component;
