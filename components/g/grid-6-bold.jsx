import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z9dj5b1vm.css';
import '../../css/m/mtqehtr4w.css';
import '../../css/c/cf-v_gbkz.css';
import '../../css/v/v7xt7db6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z9dj5b1vm"/><path class="mtqehtr4w"/><path class="cf-v_gbkz"/><path class="v7xt7db6z"/></g>`,
		"fallback": "fmicon:grid-6-bold",
	});
}

export default Component;
