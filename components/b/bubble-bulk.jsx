import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tm5699bmv.css';
import '../../css/s/s1td0uv4t.css';
import '../../css/p/p21jvkcxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tm5699bmv"/><path class="s1td0uv4t"/><path class="p21jvkcxd"/></g>`,
		"fallback": "fmicon:bubble-bulk",
	});
}

export default Component;
