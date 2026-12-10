import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sti8czi6j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sti8czi6j"/>`,
		"fallback": "selfhst:dockhand-light",
	});
}

export default Component;
