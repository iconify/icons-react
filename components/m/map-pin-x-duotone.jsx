import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jkv8dkbms.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/f/f1h6j2b6c.css';
import '../../css/q/q8e6akmhq.css';
import '../../css/z/zx-_dxf9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jkv8dkbms"/><path class="g-kmxqb-l"/><path class="f1h6j2b6c"/><path class="g-kmxqb-l"/><path class="q8e6akmhq"/><path class="zx-_dxf9w"/></g>`,
		"fallback": "kineticons:map-pin-x-duotone",
	});
}

export default Component;
