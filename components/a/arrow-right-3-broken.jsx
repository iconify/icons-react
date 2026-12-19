import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rgldz1bkv.css';
import '../../css/f/fsjw6h9am.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rgldz1bkv"/><path class="fsjw6h9am"/><path class="npexi2b6w"/></g>`,
		"fallback": "fmicon:arrow-right-3-broken",
	});
}

export default Component;
