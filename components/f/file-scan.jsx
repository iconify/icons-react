import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y8mf_ccxx.css';
import '../../css/r/rfv-85i9b.css';
import '../../css/r/rdlfr8bil.css';
import '../../css/i/i4l0xccdo.css';
import '../../css/x/xypbh5fba.css';
import '../../css/d/d4l0ogb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="y8mf_ccxx"/><path class="rfv-85i9b"/><path class="rdlfr8bil"/><path class="i4l0xccdo"/><path class="xypbh5fba"/><path class="d4l0ogb8f"/></g>`,
		"fallback": "matita:file-scan",
	});
}

export default Component;
