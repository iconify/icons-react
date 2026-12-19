import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozc63lq-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozc63lq-p"/>`,
		"fallback": "qingicon:table-row-height",
	});
}

export default Component;
