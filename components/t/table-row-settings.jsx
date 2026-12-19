import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbn7l0bus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbn7l0bus"/>`,
		"fallback": "qingicon:table-row-settings",
	});
}

export default Component;
