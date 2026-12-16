import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gxntcwfhl.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/x/xm4mvhpaz.css';
import '../../css/b/bg1gi7bsy.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="gxntcwfhl wm-k"/><path class="ol-kpp5cg wm-s"/><path class="wm-shadow xm4mvhpaz"/><path class="bg1gi7bsy wm-k"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:message-circle-off-engrave",
	});
}

export default Component;
