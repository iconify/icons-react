import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m6auxkgek.css';
import '../../css/s/s9pal-ykq.css';
import '../../css/q/q1lppgsnm.css';
import '../../css/u/ui5q4dbbl.css';
import '../../css/z/zafpuw56e.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m6auxkgek"/><path class="s9pal-ykq"/><path class="q1lppgsnm"/><path class="ui5q4dbbl"/><path class="zafpuw56e"/>`,
		"fallback": "flag:gy-4x3",
	});
}

export default Component;
