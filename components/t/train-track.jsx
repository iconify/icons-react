import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/w/weddopsmh.css';
import '../../css/i/i_z7ejbts.css';
import '../../css/l/lpxoeuygj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="weddopsmh"/><path class="i_z7ejbts"/><path class="lpxoeuygj"/></g>`,
		"fallback": "kubai-line:train-track",
	});
}

export default Component;
