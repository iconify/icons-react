import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgn16wiol.css';
import '../../css/j/jc7cpuudq.css';
import '../../css/f/fjsbszt2m.css';
import '../../css/v/vgdfj-0zd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xgn16wiol"/><path class="jc7cpuudq"/><path class="fjsbszt2m"/><path class="vgdfj-0zd"/></g>`,
		"fallback": "fmicon:recovery-convert-outline",
	});
}

export default Component;
