import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xh0sv_2lz.css';
import '../../css/k/ke88n5bpo.css';
import '../../css/q/qd-o-j-xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xh0sv_2lz"/><path class="ke88n5bpo"/><path class="qd-o-j-xs"/></g>`,
		"fallback": "kubai-line:plug-zap",
	});
}

export default Component;
