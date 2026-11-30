import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cp393v-ms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cp393v-ms"/>`,
		"fallback": "kubai-line:infinity",
	});
}

export default Component;
