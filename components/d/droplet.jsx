import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btp_izb5b.css';
import '../../css/u/uwz2d_umm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btp_izb5b"/><path class="uwz2d_umm"/></g>`,
		"fallback": "nodo:droplet",
	});
}

export default Component;
