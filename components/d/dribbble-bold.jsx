import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/yaesb4bop.css';
import '../../css/y/y-b5ecc9t.css';
import '../../css/u/um__wbc2y.css';
import '../../css/y/ymqgf6bry.css';
import '../../css/b/b4iolgbyb.css';
import '../../css/u/uolbxdaip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="yaesb4bop"/><path class="y-b5ecc9t"/><path class="um__wbc2y"/><path class="ymqgf6bry"/><path class="b4iolgbyb"/><path class="uolbxdaip"/></g>`,
		"fallback": "fmicon:dribbble-bold",
	});
}

export default Component;
