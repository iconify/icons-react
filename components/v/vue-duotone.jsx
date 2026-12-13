import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmgj01bdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmgj01bdj primary"/>`,
		"fallback": "iconaut:vue-duotone",
	});
}

export default Component;
