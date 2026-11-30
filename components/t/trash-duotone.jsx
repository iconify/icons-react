import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zzzhx8bvf.css';
import '../../css/j/jbzl1pb6d.css';
import '../../css/i/ixgsarvgk.css';
import '../../css/r/rp5tnubzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zzzhx8bvf"/><path class="jbzl1pb6d"/><path class="ixgsarvgk"/><path class="rp5tnubzi"/></g>`,
		"fallback": "kineticons:trash-duotone",
	});
}

export default Component;
