import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mpxfidbef.css';
import '../../css/i/iqd78nbxq.css';
import '../../css/g/gz0kblblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mpxfidbef"/><path class="iqd78nbxq"/><path class="gz0kblblt"/></g>`,
		"fallback": "kubai-line:hard-drive",
	});
}

export default Component;
