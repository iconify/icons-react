import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/p/p89m5wbdp.css';
import '../../css/y/yg1zdibzt.css';
import '../../css/m/m-fx9dber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="p89m5wbdp"/><path class="yg1zdibzt"/></g><path class="m-fx9dber"/>`,
		"fallback": "pikaicons:filter-vertical-contrast",
	});
}

export default Component;
