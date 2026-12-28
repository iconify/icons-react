import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/miusgdbpn.css';
import '../../css/k/knbuq-bcp.css';
import '../../css/e/e4zqaibmk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="miusgdbpn"/><path class="knbuq-bcp"/><path class="e4zqaibmk"/>`,
		"fallback": "flag:to-1x1",
	});
}

export default Component;
