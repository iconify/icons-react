import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wgjfohb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wgjfohb4k"/>`,
		"fallback": "tabler:creative-commons-sa-filled",
	});
}

export default Component;
