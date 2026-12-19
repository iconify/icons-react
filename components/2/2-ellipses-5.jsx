import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/swrl5ubkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="swrl5ubkn"/>`,
		"fallback": "qingicon:2-ellipses-5",
	});
}

export default Component;
