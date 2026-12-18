import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/z/zw7nylbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="9.5" x2="9.5" y1="3.5" y2="20.5"/><line x1="3" x2="9.5" y1="9.25" y2="9.25"/><line x1="3" x2="9.5" y1="14.75" y2="14.75"/><line x1="12.25" x2="18.25" y1="12" y2="12"/><path class="zw7nylbfm"/></g>`,
		"fallback": "nodo:table-freeze-column",
	});
}

export default Component;
