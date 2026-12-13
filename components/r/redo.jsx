import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-atp3-ve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-atp3-ve"/>`,
		"fallback": "meteor-icons:redo",
	});
}

export default Component;
