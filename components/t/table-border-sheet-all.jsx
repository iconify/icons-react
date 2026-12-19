import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwl9isn6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwl9isn6i"/>`,
		"fallback": "qingicon:table-border-sheet-all",
	});
}

export default Component;
