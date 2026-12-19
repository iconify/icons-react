import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/a/a7c_2obdl.css';
import '../../css/c/ckeekcbdk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="a7c_2obdl"/><path class="ckeekcbdk"/></g>`,
		"fallback": "fmicon:bootstrap",
	});
}

export default Component;
