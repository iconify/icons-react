import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozkkc6bte.css';
import '../../css/x/xb1m5tb1m.css';
import '../../css/b/bwnl8ppln.css';
import '../../css/t/th26jibww.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozkkc6bte"/><path class="xb1m5tb1m"/><path class="bwnl8ppln"/><path class="th26jibww"/>`,
		"fallback": "flag:dj-1x1",
	});
}

export default Component;
