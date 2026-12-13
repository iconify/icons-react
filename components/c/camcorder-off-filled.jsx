import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h52xdv6wx.css';
import '../../css/y/ykvuddmeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="h52xdv6wx"/><path class="ykvuddmeu"/>`,
		"fallback": "lucide-extended:camcorder-off-filled",
	});
}

export default Component;
