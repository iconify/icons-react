import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fxmdik31b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fxmdik31b"/>`,
		"fallback": "qingicon:table-freeze-to-column",
	});
}

export default Component;
