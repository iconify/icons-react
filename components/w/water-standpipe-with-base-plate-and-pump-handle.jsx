import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-3fk-b-p.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-3fk-b-p"/>`,
		"fallback": "pinhead:water-standpipe-with-base-plate-and-pump-handle",
	});
}

export default Component;
