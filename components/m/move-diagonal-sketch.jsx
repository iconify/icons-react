import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o7yxvugpl.css';
import '../../css/d/d4p05yblq.css';
import '../../css/r/rgb838_nc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="o7yxvugpl wm-a"/><path class="d4p05yblq wm-k"/><path class="rgb838_nc wm-a"/></g>`,
		"fallback": "withicons:move-diagonal-sketch",
	});
}

export default Component;
