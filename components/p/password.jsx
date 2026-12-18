import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/apxmh8btx.css';
import '../../css/u/ucyryabub.css';
import '../../css/e/emb0okbzk.css';
import '../../css/l/lzj08ubnr.css';
import '../../css/n/njz2v0ble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="apxmh8btx"/><path class="ucyryabub"/><path class="emb0okbzk"/><path class="lzj08ubnr"/><path class="njz2v0ble"/></g>`,
		"fallback": "kubai-line:password",
	});
}

export default Component;
