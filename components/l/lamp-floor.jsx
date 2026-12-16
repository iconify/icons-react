import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ldg5gjsgn.css';
import '../../css/s/stsa0hu0j.css';
import '../../css/a/aiblb2bgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ldg5gjsgn"/><path class="stsa0hu0j"/><path class="aiblb2bgb"/></g>`,
		"fallback": "withicons-bauhaus:lamp-floor",
	});
}

export default Component;
