import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dbmf4dlgo.css';
import '../../css/f/fpk7nwl3w.css';
import '../../css/l/l693uebwl.css';
import '../../css/p/pt3g7kddl.css';
import '../../css/q/q--ezrwxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="dbmf4dlgo wm-k"/><path class="fpk7nwl3w wm-a"/><path class="l693uebwl wm-shadow"/><path class="pt3g7kddl wm-k"/><path class="q--ezrwxt wm-a"/></g>`,
		"fallback": "withicons:shoe-engrave",
	});
}

export default Component;
