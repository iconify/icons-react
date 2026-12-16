import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/csg9brbyt.css';
import '../../css/x/xzogvl5at.css';
import '../../css/p/pxt1libdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="csg9brbyt"/><path class="xzogvl5at"/><path class="pxt1libdp"/></g>`,
		"fallback": "withicons-bauhaus:tv-minimal",
	});
}

export default Component;
