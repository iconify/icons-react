import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lbv-npdiw.css';
import '../../css/y/ymvcv4bsc.css';
import '../../css/k/kgdvowbus.css';
import '../../css/r/rhowa_xme.css';
import '../../css/v/vfj8q6b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lbv-npdiw"/><path class="ymvcv4bsc"/><path class="kgdvowbus"/><path class="rhowa_xme"/><path class="vfj8q6b6h"/></g>`,
		"fallback": "kubai-line:wristwatch",
	});
}

export default Component;
