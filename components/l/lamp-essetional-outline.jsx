import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hb7d09bba.css';
import '../../css/s/s3xssjboy.css';
import '../../css/n/n98yopbxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hb7d09bba"/><path class="s3xssjboy"/><path class="n98yopbxd"/></g>`,
		"fallback": "fmicon:lamp-essetional-outline",
	});
}

export default Component;
