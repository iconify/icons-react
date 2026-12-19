import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/il9d3etqi.css';
import '../../css/n/n1_1todsm.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/q/qxkqmab_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="il9d3etqi"/><path class="n1_1todsm"/><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="qxkqmab_u"/></g>`,
		"fallback": "fmicon:note-add",
	});
}

export default Component;
