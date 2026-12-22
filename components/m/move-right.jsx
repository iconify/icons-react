import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t-zs0j1el.css';
import '../../css/s/srret8bmh.css';
import '../../css/x/xxihxtb6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t-zs0j1el"/><path class="srret8bmh"/><path class="xxihxtb6s"/></g>`,
		"fallback": "matita:move-right",
	});
}

export default Component;
