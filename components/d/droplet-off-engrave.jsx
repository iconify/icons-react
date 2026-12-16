import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zyelyfr_i.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/y/yiyj1-pyl.css';
import '../../css/i/ihk16bb8f.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k zyelyfr_i"/><path class="ol-kpp5cg wm-s"/><path class="wm-shadow yiyj1-pyl"/><path class="ihk16bb8f wm-k"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:droplet-off-engrave",
	});
}

export default Component;
