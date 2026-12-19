import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eg6jen-fc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eg6jen-fc"/>`,
		"fallback": "qingicon:padding-right",
	});
}

export default Component;
