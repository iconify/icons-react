import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yvep50bzk.css';
import '../../css/q/qn1ltab8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yvep50bzk"/><path class="qn1ltab8e"/>`,
		"fallback": "pikaicons:alarm-contrast",
	});
}

export default Component;
