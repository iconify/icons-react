import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mvzuabcfv.css';
import '../../css/c/c16f-jb3w.css';
import '../../css/o/o24dbfk2s.css';
import '../../css/a/aszii2qta.css';
import '../../css/o/oqfv9rb9x.css';
import '../../css/y/yv0l18bcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mvzuabcfv"/><path class="c16f-jb3w"/><path class="o24dbfk2s"/><path class="aszii2qta"/><path class="oqfv9rb9x"/><path class="yv0l18bcs"/></g>`,
		"fallback": "kineticons:align-vertical-space-between-filled",
	});
}

export default Component;
