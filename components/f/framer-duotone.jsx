import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/q_j846bwf.css';
import '../../css/m/m_-jb44tf.css';
import '../../css/g/gx2ljvd8j.css';
import '../../css/d/d36tr_hqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="q_j846bwf"/><path class="m_-jb44tf"/></g><path class="gx2ljvd8j"/><path class="d36tr_hqz"/></g>`,
		"fallback": "fmicon:framer-duotone",
	});
}

export default Component;
