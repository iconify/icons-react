import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hkusswbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hkusswbzt"/>`,
		"fallback": "tabler:pentagon-number-0-filled",
	});
}

export default Component;
