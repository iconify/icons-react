import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q9ohazbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q9ohazbew"/>`,
		"fallback": "qingicon:table-freeze-to-row",
	});
}

export default Component;
