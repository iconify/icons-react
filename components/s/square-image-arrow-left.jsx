import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ibxc2vb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ibxc2vb6d"/>`,
		"fallback": "qingicon:square-image-arrow-left",
	});
}

export default Component;
