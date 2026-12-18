import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/e/e9tc_n5de.css';
import '../../css/j/j4p2wsb9m.css';
import '../../css/m/mdoy-ok0h.css';
import '../../css/m/myu9vzbbz.css';
import '../../css/q/qkx1dtbse.css';
import '../../css/j/jwg8dcbui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="e9tc_n5de"/><path class="j4p2wsb9m"/><path class="mdoy-ok0h"/></g><path class="myu9vzbbz"/><path class="qkx1dtbse"/><path class="jwg8dcbui"/>`,
		"fallback": "pikaicons:layout-grid-stack-up-contrast",
	});
}

export default Component;
