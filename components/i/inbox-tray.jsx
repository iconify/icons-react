import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/d/dmmvkybgd.css';
import '../../css/t/t-_ro7xsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xftrecc6u"/><path class="dmmvkybgd"/><line x1="12" x2="12" y1="6.5" y2="11"/><path class="t-_ro7xsc"/></g>`,
		"fallback": "nodo:inbox-tray",
	});
}

export default Component;
