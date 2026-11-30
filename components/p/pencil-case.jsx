import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pzhn6sbsc.css';
import '../../css/y/yz5c2ybqg.css';
import '../../css/w/wcek_yajd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pzhn6sbsc"/><path class="yz5c2ybqg"/><path class="wcek_yajd"/></g>`,
		"fallback": "kubai-line:pencil-case",
	});
}

export default Component;
