import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hnh8ub0vq.css';
import '../../css/j/j1p8z-cgx.css';
import '../../css/h/h3lev5bfh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hnh8ub0vq"/><path class="j1p8z-cgx"/><path class="h3lev5bfh"/>`,
		"fallback": "selfhst:screenmeet",
	});
}

export default Component;
