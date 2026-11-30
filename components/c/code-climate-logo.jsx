import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t470ndb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t470ndb0l"/>`,
		"fallback": "kineticons:code-climate-logo",
	});
}

export default Component;
