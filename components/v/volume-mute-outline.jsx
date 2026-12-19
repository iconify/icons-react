import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zj0g_hb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zj0g_hb6w"/>`,
		"fallback": "fmicon:volume-mute-outline",
	});
}

export default Component;
