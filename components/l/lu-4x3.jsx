import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lyroak62h.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/z/z8ps-b1jm.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lyroak62h"/><path class="dwdj3_b_r"/><path class="z8ps-b1jm"/>`,
		"fallback": "flag:lu-4x3",
	});
}

export default Component;
