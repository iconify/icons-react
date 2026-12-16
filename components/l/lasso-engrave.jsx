import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oy5kuqbeg.css';
import '../../css/v/vw7zt4_3y.css';
import '../../css/r/rirh95sri.css';
import '../../css/g/gfub-sbsw.css';
import '../../css/g/gfhhpg7cn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="oy5kuqbeg wm-k"/><path class="vw7zt4_3y wm-shadow"/><path class="rirh95sri wm-k"/><path class="gfub-sbsw wm-k"/><path class="gfhhpg7cn wm-k"/></g>`,
		"fallback": "withicons:lasso-engrave",
	});
}

export default Component;
