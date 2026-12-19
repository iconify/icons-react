import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwpyttb9p.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kwpyttb9p"/><path class="wdl-ttwhv"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g>`,
		"fallback": "fmicon:document-text-2-outline",
	});
}

export default Component;
