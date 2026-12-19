import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zyxg89bec.css';
import '../../css/r/rylokonou.css';
import '../../css/o/o1y_ffrca.css';
import '../../css/v/v6jeqwb3w.css';
import '../../css/g/g34-b8mvs.css';
import '../../css/i/is8q_lyyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zyxg89bec"/><path class="rylokonou"/><path class="o1y_ffrca"/></g><path class="v6jeqwb3w"/><path class="g34-b8mvs"/><path class="is8q_lyyx"/></g>`,
		"fallback": "fmicon:align-left-duotone",
	});
}

export default Component;
