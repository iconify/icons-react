import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/x/xwztl5b7n.css';
import '../../css/x/xf9isfb7k.css';
import '../../css/g/g-0tpo9rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="xwztl5b7n"/><path class="xf9isfb7k"/><path class="g-0tpo9rk"/></g>`,
		"fallback": "fmicon:ticket-discount",
	});
}

export default Component;
