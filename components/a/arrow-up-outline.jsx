import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/buche4baz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="buche4baz"/>`,
		"fallback": "fmicon:arrow-up-outline",
	});
}

export default Component;
