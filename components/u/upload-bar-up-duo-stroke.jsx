import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgtvh035g.css';
import '../../css/i/iw1u8sbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgtvh035g"/><path class="iw1u8sbzs"/>`,
		"fallback": "pikaicons:upload-bar-up-duo-stroke",
	});
}

export default Component;
