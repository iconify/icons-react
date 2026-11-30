import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xh0sv_2lz.css';
import '../../css/c/cu6lhpz_l.css';
import '../../css/o/om3yp8_ls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xh0sv_2lz"/><path class="cu6lhpz_l"/><path class="om3yp8_ls"/></g>`,
		"fallback": "kubai-line:plug",
	});
}

export default Component;
