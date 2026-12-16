import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c2z6_o6gu.css';
import '../../css/z/z4axd4bys.css';
import '../../css/k/k6glacc0g.css';
import '../../css/h/hh4qwkmyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c2z6_o6gu"/><path class="wm-k z4axd4bys"/><path class="k6glacc0g wm-k"/><path class="hh4qwkmyn wm-a"/></g>`,
		"fallback": "withicons:cctv-sketch",
	});
}

export default Component;
