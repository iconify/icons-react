import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f1r212ifa.css';
import '../../css/f/f8yslkboq.css';
import '../../css/n/n7efs8b-l.css';
import '../../css/w/wzcw-sbjm.css';
import '../../css/v/v-zkgdpsq.css';
import '../../css/f/fo34tvbql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f1r212ifa"/><path class="f8yslkboq"/></g><path class="n7efs8b-l"/><path class="wzcw-sbjm"/><path class="v-zkgdpsq"/><path class="fo34tvbql"/></g>`,
		"fallback": "fmicon:arrow-3-duotone",
	});
}

export default Component;
