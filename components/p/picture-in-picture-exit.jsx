import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z9_751dzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z9_751dzf"/>`,
		"fallback": "qingicon:picture-in-picture-exit",
	});
}

export default Component;
