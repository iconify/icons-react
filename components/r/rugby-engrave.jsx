import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hrkylnjhg.css';
import '../../css/v/v1ro_hgvs.css';
import '../../css/e/ekb3pxpsx.css';
import '../../css/o/o64ibpbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hrkylnjhg wm-k"/><path class="v1ro_hgvs wm-shadow"/><path class="ekb3pxpsx wm-k"/><path class="o64ibpbki wm-a"/></g>`,
		"fallback": "withicons:rugby-engrave",
	});
}

export default Component;
