import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qt-7ffxgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qt-7ffxgr"/>`,
		"fallback": "kineticons:cakephp-logo",
	});
}

export default Component;
