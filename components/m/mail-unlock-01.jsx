import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wo2mc-qtj.css';
import '../../css/r/rbmi3mvoy.css';
import '../../css/g/gf6bi4qpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wo2mc-qtj"/><path class="rbmi3mvoy"/><path class="gf6bi4qpd"/></g>`,
		"fallback": "hugeicons:mail-unlock-01",
	});
}

export default Component;
