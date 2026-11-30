import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/ol_pv6jip.css';
import '../../css/w/w5pv_2bae.css';
import '../../css/g/g819g5bvk.css';
import '../../css/w/wcug0hnsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ol_pv6jip"/><path class="w5pv_2bae"/><path class="g819g5bvk"/><path class="wcug0hnsv"/></g>`,
		"fallback": "kineticons:clef-bass-duotone",
	});
}

export default Component;
