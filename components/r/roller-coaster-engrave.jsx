import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/coz7b5bvc.css';
import '../../css/k/ks0h41bbr.css';
import '../../css/e/ezv9i8brw.css';
import '../../css/o/oh9jhybba.css';
import '../../css/g/g5svgccyv.css';
import '../../css/m/m6so0xkgq.css';
import '../../css/g/gl75f9jtk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="coz7b5bvc wm-k"/><path class="ks0h41bbr wm-s"/><path class="ezv9i8brw wm-shadow"/><path class="oh9jhybba wm-k"/><path class="g5svgccyv wm-s"/><path class="m6so0xkgq wm-k"/><path class="gl75f9jtk wm-s"/></g>`,
		"fallback": "withicons:roller-coaster-engrave",
	});
}

export default Component;
