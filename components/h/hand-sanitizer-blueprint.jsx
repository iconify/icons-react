import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tczfaysvi.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/h/h0c00hbio.css';
import '../../css/d/djhn1qpjm.css';
import '../../css/d/d4gco-bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="tczfaysvi wm-deco"/><path class="f22o3bcfn wm-deco"/><path class="h0c00hbio wm-k"/><path class="djhn1qpjm wm-a"/><path class="d4gco-bsq wm-a"/></g>`,
		"fallback": "withicons:hand-sanitizer-blueprint",
	});
}

export default Component;
