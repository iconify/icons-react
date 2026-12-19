import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ljom0lb4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ljom0lb4w"/>`,
		"fallback": "qingicon:circle-gap-right-dot",
	});
}

export default Component;
