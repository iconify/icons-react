import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/omo5xqbbd.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/t/tovzzzbuh.css';
import '../../css/g/g9dhttlon.css';
import '../../css/p/pxs307brl.css';
import '../../css/n/ntq1gpbek.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="omo5xqbbd wm-k"/><path class="ol-kpp5cg wm-s"/><path class="tovzzzbuh wm-shadow"/><path class="g9dhttlon wm-k"/><path class="pxs307brl wm-k"/><path class="ntq1gpbek wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:megaphone-off-engrave",
	});
}

export default Component;
