import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ud53zfe7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ud53zfe7s"/>`,
		"fallback": "qingicon:shape-long-rectangle",
	});
}

export default Component;
