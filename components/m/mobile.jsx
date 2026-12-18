import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hrwr-sbdo.css';
import '../../css/t/t4c2o3bgs.css';
import '../../css/g/gf1vb61wm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hrwr-sbdo"/><path class="t4c2o3bgs"/><path class="gf1vb61wm"/></g>`,
		"fallback": "biskit:mobile",
	});
}

export default Component;
