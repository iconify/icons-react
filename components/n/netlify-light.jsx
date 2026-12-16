import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zbl4isbuj.css';
import '../../css/z/zmkw-mbkx.css';
import '../../css/n/nd_k5jy7p.css';

const viewBox = {"width":390,"height":390};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zbl4isbuj"><path clip-rule="evenodd" class="zmkw-mbkx"/><path class="nd_k5jy7p"/></g>`,
		"fallback": "thesvg-color:netlify-light",
	});
}

export default Component;
