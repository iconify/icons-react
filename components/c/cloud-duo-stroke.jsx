import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f09hpteui.css';
import '../../css/x/xsaqg7g3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f09hpteui"/><path class="xsaqg7g3b"/>`,
		"fallback": "pikaicons:cloud-duo-stroke",
	});
}

export default Component;
