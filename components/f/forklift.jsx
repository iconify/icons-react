import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kmhssfbox.css';
import '../../css/k/km3h1bbzc.css';
import '../../css/u/udbtn3bac.css';
import '../../css/p/p_-dycc4o.css';
import '../../css/d/dzbwwcb8y.css';
import '../../css/g/gj24tohql.css';
import '../../css/o/odu51tbkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kmhssfbox"/><path class="km3h1bbzc"/><path class="udbtn3bac"/><path class="p_-dycc4o"/><path class="dzbwwcb8y"/><path class="gj24tohql"/><path class="odu51tbkx"/></g>`,
		"fallback": "kineticons:forklift",
	});
}

export default Component;
