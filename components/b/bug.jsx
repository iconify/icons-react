import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cowrm8wgw.css';
import '../../css/d/dwa96xu8s.css';
import '../../css/z/zl2vwcmbb.css';
import '../../css/q/qpm55oe7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cowrm8wgw"/><path class="dwa96xu8s"/><path class="zl2vwcmbb"/><path class="qpm55oe7v"/></g>`,
		"fallback": "kubai-line:bug",
	});
}

export default Component;
