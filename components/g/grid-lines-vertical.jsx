import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmz0k9grr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmz0k9grr"/>`,
		"fallback": "lucide:grid-lines-vertical",
	});
}

export default Component;
