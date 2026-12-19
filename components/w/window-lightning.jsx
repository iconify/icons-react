import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mbg_bydbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mbg_bydbe"/>`,
		"fallback": "qingicon:window-lightning",
	});
}

export default Component;
