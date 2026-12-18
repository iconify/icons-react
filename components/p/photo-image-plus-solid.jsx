import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flxtim63d.css';
import '../../css/x/xsvlo5liw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="flxtim63d"/><path class="xsvlo5liw"/>`,
		"fallback": "pikaicons:photo-image-plus-solid",
	});
}

export default Component;
