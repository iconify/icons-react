import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xh-1wdoen.css';
import '../../css/c/cqqurwxaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xh-1wdoen"/><path class="cqqurwxaa"/>`,
		"fallback": "pikaicons:external-link-square-duo-stroke",
	});
}

export default Component;
