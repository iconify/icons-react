import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/i/i-r5gil-u.css';
import '../../css/l/lq7a-_8su.css';
import '../../css/w/w6drkeu8u.css';
import '../../css/s/sw6mjab5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yw2wdncae"/><path class="i-r5gil-u"/><path class="lq7a-_8su"/><path class="w6drkeu8u"/><path class="sw6mjab5l"/></g>`,
		"fallback": "fmicon:alarm",
	});
}

export default Component;
