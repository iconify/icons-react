import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ofcmxfb7o.css';
import '../../css/x/x8f2gghbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ofcmxfb7o"/><path clip-rule="evenodd" class="x8f2gghbk"/>`,
		"fallback": "pikaicons:fire-duo-solid",
	});
}

export default Component;
