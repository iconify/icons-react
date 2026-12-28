import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/us2ujcc0w.css';
import '../../css/a/aavm8lb8i.css';
import '../../css/a/a3dajzz1o.css';
import '../../css/r/ro4z2mb7e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="us2ujcc0w"/><path class="aavm8lb8i"/><path class="a3dajzz1o"/><path class="ro4z2mb7e"/>`,
		"fallback": "flag:tz-1x1",
	});
}

export default Component;
