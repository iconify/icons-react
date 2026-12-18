import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wgsyi0bys.css';
import '../../css/u/ucyryabub.css';
import '../../css/e/emb0okbzk.css';
import '../../css/l/lzj08ubnr.css';
import '../../css/u/u3uu5ybwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wgsyi0bys"/><path class="ucyryabub"/><path class="emb0okbzk"/><path class="lzj08ubnr"/><path class="u3uu5ybwn"/></g>`,
		"fallback": "kubai-line:password-check",
	});
}

export default Component;
