import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/udgji8wla.css';
import '../../css/c/ckha3fbwo.css';
import '../../css/n/nhz35-byc.css';
import '../../css/z/zdsdvjzkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="udgji8wla"/><path class="ckha3fbwo"/><path class="nhz35-byc"/><path clip-rule="evenodd" class="zdsdvjzkp"/>`,
		"fallback": "pikaicons:user-circle-duo-stroke",
	});
}

export default Component;
