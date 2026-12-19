import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/llu_57bar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="llu_57bar"/>`,
		"fallback": "qingicon:justify-content-flex-start",
	});
}

export default Component;
