import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/b/bjlej272g.css';
import '../../css/r/rmzk79pfn.css';
import '../../css/v/vnu_-ubgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="bjlej272g"/><path class="rmzk79pfn"/><path class="vnu_-ubgu"/></g>`,
		"fallback": "fmicon:receipt-text-twotone",
	});
}

export default Component;
