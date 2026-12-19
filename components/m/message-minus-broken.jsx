import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1dxnpbmk.css';
import '../../css/v/vy7-mmb-p.css';
import '../../css/v/v0vr5sxho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1dxnpbmk"/><path class="vy7-mmb-p"/><path class="v0vr5sxho"/></g>`,
		"fallback": "fmicon:message-minus-broken",
	});
}

export default Component;
