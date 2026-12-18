import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhleo5b6p.css';
import '../../css/y/yqmfts9fc.css';
import '../../css/b/bnotl1bth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhleo5b6p"/><path class="yqmfts9fc"/><line x1="12" x2="12" y1="10" y2="7"/><path class="bnotl1bth"/></g>`,
		"fallback": "nodo:seed",
	});
}

export default Component;
