import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/npexi2b6w.css';
import '../../css/x/xtbirvgho.css';
import '../../css/g/g314hu9wf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="npexi2b6w"/><path class="xtbirvgho"/><path class="g314hu9wf"/></g>`,
		"fallback": "fmicon:pause-circle-broken",
	});
}

export default Component;
