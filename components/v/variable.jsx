import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fb36_zv_d.css';
import '../../css/x/xm5xw61jq.css';
import '../../css/a/ajkm4g1km.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fb36_zv_d"/><path class="xm5xw61jq"/><path class="ajkm4g1km"/></g>`,
		"fallback": "kubai-line:variable",
	});
}

export default Component;
