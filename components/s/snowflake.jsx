import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxj_d7bmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxj_d7bmg"/>`,
		"fallback": "pikaicons:snowflake",
	});
}

export default Component;
