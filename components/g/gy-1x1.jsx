import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_rf8ubdv.css';
import '../../css/r/rngin4b2q.css';
import '../../css/x/xq4_3sgvt.css';
import '../../css/l/llsxanbbh.css';
import '../../css/s/sy5qr0b_t.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y_rf8ubdv"/><path class="rngin4b2q"/><path class="xq4_3sgvt"/><path class="llsxanbbh"/><path class="sy5qr0b_t"/>`,
		"fallback": "flag:gy-1x1",
	});
}

export default Component;
