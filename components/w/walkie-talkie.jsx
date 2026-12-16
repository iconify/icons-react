import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xv-h1lbnu.css';
import '../../css/o/obbcp5bix.css';
import '../../css/s/s-zfljbmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="xv-h1lbnu"/><path class="obbcp5bix"/><path class="s-zfljbmw"/></g>`,
		"fallback": "withicons-bauhaus:walkie-talkie",
	});
}

export default Component;
