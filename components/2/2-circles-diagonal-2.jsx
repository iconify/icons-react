import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cdxf_p5wx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cdxf_p5wx"/>`,
		"fallback": "qingicon:2-circles-diagonal-2",
	});
}

export default Component;
