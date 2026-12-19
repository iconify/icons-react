import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/b/bjlej272g.css';
import '../../css/x/xi08b8bsd.css';
import '../../css/s/sbu-whbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="bjlej272g"/><path class="xi08b8bsd"/><path class="sbu-whbya"/></g>`,
		"fallback": "fmicon:receipt-text",
	});
}

export default Component;
