import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/m171flb0f.css';
import '../../css/m/mi7u1lf1t.css';
import '../../css/y/ykhwy3i8r.css';
import '../../css/o/opv62mx4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="m171flb0f wm-k"/><path class="mi7u1lf1t wm-a"/><path class="wm-k ykhwy3i8r"/><path class="opv62mx4i wm-a"/></g>`,
		"fallback": "withicons:rotate-3d-sketch",
	});
}

export default Component;
