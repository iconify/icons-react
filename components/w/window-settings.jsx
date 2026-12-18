import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6zxz0b-f.css';
import '../../css/w/w5t4udb6q.css';
import '../../css/z/zw0irccjv.css';
import '../../css/b/bwr2dwtkb.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s6zxz0b-f"/><line x1="2.5" x2="21.5" y1="9.5" y2="9.5"/><circle class="w5t4udb6q"/><circle class="zw0irccjv"/><circle class="bwr2dwtkb"/><path class="yghwbpbka"/></g>`,
		"fallback": "nodo:window-settings",
	});
}

export default Component;
