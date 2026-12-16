import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yrmlvubho.css';
import '../../css/n/n152-gq6n.css';
import '../../css/x/xf3hjub1j.css';
import '../../css/n/n6_lqrb-h.css';
import '../../css/a/affsrbcja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yrmlvubho"/><path class="n152-gq6n wm-a"/><path class="wm-shadow xf3hjub1j"/><path class="n6_lqrb-h wm-k"/><path class="affsrbcja wm-a"/></g>`,
		"fallback": "withicons:folder-output-engrave",
	});
}

export default Component;
