import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/p/pjjdznbsf.css';
import '../../css/g/gne5vtb2g.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="pjjdznbsf"/><path class="gne5vtb2g"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:zoom-twotone",
	});
}

export default Component;
