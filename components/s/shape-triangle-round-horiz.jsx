import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjo-o5brq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjo-o5brq"/>`,
		"fallback": "qingicon:shape-triangle-round-horiz",
	});
}

export default Component;
