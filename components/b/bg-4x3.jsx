import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/w/w67lo8bsn.css';
import '../../css/c/c5zqg9bcz.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="w67lo8bsn"/><path class="c5zqg9bcz"/>`,
		"fallback": "flag:bg-4x3",
	});
}

export default Component;
