import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ernyesb_l.css';
import '../../css/z/zzdnpccjb.css';
import '../../css/n/nrvmps7pg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ernyesb_l"/><path class="zzdnpccjb"/><path class="nrvmps7pg"/></g>`,
		"fallback": "fmicon:folder-favorite-broken",
	});
}

export default Component;
