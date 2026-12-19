import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iv-9af0rp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iv-9af0rp"/>`,
		"fallback": "qingicon:folder-plus-corner",
	});
}

export default Component;
