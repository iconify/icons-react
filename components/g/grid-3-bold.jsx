import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w5s40ku-r.css';
import '../../css/m/m7_lklghd.css';
import '../../css/f/fjhgcxblj.css';
import '../../css/k/kajtctndk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w5s40ku-r"/><path class="m7_lklghd"/><path class="fjhgcxblj"/><path class="kajtctndk"/></g>`,
		"fallback": "fmicon:grid-3-bold",
	});
}

export default Component;
