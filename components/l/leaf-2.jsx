import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vx53v_b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vx53v_b4b"/>`,
		"fallback": "qingicon:leaf-2",
	});
}

export default Component;
