import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6nuzh7pb.css';
import '../../css/c/chpfp_bui.css';
import '../../css/q/q1sd-uwao.css';
import '../../css/y/yx31gacqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u6nuzh7pb"/><path class="chpfp_bui"/><path class="q1sd-uwao"/><path class="yx31gacqw"/></g>`,
		"fallback": "kubai-line:scroll",
	});
}

export default Component;
