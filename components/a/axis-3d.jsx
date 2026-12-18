import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u32elrbmt.css';
import '../../css/d/dj440-bbs.css';
import '../../css/n/njh4w_b6y.css';
import '../../css/k/kleyrgmsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u32elrbmt"/><path class="dj440-bbs"/><path class="njh4w_b6y"/><path class="kleyrgmsn"/></g>`,
		"fallback": "kubai-line:axis-3d",
	});
}

export default Component;
