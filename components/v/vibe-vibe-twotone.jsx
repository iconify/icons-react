import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/n/n-77h4j4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/e/eqm-j3bys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="n-77h4j4r"/><path class="ey-iqibqg"/><path class="eqm-j3bys"/></g>`,
		"fallback": "fmicon:vibe-vibe-twotone",
	});
}

export default Component;
