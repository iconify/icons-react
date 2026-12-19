import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/k/kre1s3-hs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v-ddu-1ck"/><path class="kre1s3-hs"/></g>`,
		"fallback": "siunta:pickup-check",
	});
}

export default Component;
