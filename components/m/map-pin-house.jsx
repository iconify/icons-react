import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zp0ng9pts.css';
import '../../css/j/j2hilo-fm.css';
import '../../css/s/s5mhiutxe.css';
import '../../css/g/gj-ozbbsk.css';
import '../../css/f/ff3iz8bae.css';
import '../../css/o/odb4jcbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow zp0ng9pts"/><path class="j2hilo-fm"/><path class="s5mhiutxe"/><path class="gj-ozbbsk"/><path class="ff3iz8bae wm-shine"/><path class="odb4jcbcd wm-deco"/></g>`,
		"fallback": "withicons-sticker:map-pin-house",
	});
}

export default Component;
