import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r1hq4ib_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r1hq4ib_g"/>`,
		"fallback": "kubai-line:chevron-right",
	});
}

export default Component;
