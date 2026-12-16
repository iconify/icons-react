import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zbz4ekbcs.css';
import '../../css/l/lujdzoqdx.css';
import '../../css/p/psss0jqnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zbz4ekbcs"/><path class="lujdzoqdx wm-shadow"/><path class="psss0jqnb"/></g>`,
		"fallback": "withicons-brutal:chart-waterfall",
	});
}

export default Component;
