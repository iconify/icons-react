import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sgqqb2b5j.css';
import '../../css/b/blalmlb3v.css';
import '../../css/u/utrhacbou.css';
import '../../css/q/qrqqiocxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sgqqb2b5j"/><path class="blalmlb3v"/><path class="utrhacbou"/><path class="qrqqiocxs"/></g>`,
		"fallback": "biskit:archive-book",
	});
}

export default Component;
