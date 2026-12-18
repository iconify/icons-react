import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u6cw6slfp.css';
import '../../css/j/j57hivbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u6cw6slfp"/><path class="j57hivbxj"/>`,
		"fallback": "pikaicons:cctv-contrast",
	});
}

export default Component;
