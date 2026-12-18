import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/owly033wx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="owly033wx"/>`,
		"fallback": "pikaicons:minus-circle",
	});
}

export default Component;
