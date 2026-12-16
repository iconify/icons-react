import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hbp0v5dzq.css';
import '../../css/k/khlpadt8s.css';
import '../../css/y/yzbutbb_u.css';
import '../../css/t/tufdk9bcg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hbp0v5dzq"/><path class="khlpadt8s wm-shadow"/><path class="yzbutbb_u"/><path class="tufdk9bcg"/></g>`,
		"fallback": "withicons:hand-grab-engrave",
	});
}

export default Component;
