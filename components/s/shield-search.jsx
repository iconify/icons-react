import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fnn2ncb7l.css';
import '../../css/g/gfe6ediqe.css';
import '../../css/w/wk0_gmb_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fnn2ncb7l"/><path class="gfe6ediqe"/><path class="wk0_gmb_j"/></g>`,
		"fallback": "fmicon:shield-search",
	});
}

export default Component;
