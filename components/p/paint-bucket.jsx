import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ww9rgqbkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ww9rgqbkx"/>`,
		"fallback": "qingicon:paint-bucket",
	});
}

export default Component;
