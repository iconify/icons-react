import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzi_4bc9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzi_4bc9n"/>`,
		"fallback": "fmicon:tag-2-bold",
	});
}

export default Component;
