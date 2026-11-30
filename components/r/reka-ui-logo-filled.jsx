import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncm__ebdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ncm__ebdi"/>`,
		"fallback": "kineticons:reka-ui-logo-filled",
	});
}

export default Component;
