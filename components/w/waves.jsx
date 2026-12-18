import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xiv-o-bai.css';
import '../../css/f/fbtw6ubha.css';
import '../../css/f/furo9cekm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xiv-o-bai"/><path class="fbtw6ubha"/><path class="furo9cekm"/></g>`,
		"fallback": "biskit:waves",
	});
}

export default Component;
