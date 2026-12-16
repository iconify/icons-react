import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mmg7f1_ap.css';
import '../../css/g/ghuygmbqm.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/z/z6hzgmmzm.css';
import '../../css/r/rlxe79bbc.css';
import '../../css/j/jm-o6kx0w.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mmg7f1_ap wm-k"/><path class="ghuygmbqm wm-a"/><path class="ol-kpp5cg wm-s"/><path class="wm-shadow z6hzgmmzm"/><path class="rlxe79bbc wm-k"/><path class="jm-o6kx0w wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:pencil-off-engrave",
	});
}

export default Component;
