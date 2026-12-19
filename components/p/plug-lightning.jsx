import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kh4pv9eim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kh4pv9eim"/>`,
		"fallback": "qingicon:plug-lightning",
	});
}

export default Component;
