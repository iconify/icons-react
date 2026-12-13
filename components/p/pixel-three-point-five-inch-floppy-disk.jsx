import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u_rmp6ypz.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u_rmp6ypz"/>`,
		"fallback": "pinhead:pixel-three-point-five-inch-floppy-disk",
	});
}

export default Component;
