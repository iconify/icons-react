import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ng48t0lhy.css';
import '../../css/k/kapatj5aj.css';
import '../../css/i/ifj1vr2bh.css';
import '../../css/y/y_hepbcza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ng48t0lhy"/><path class="kapatj5aj"/><path class="ifj1vr2bh"/><path class="y_hepbcza"/></g>`,
		"fallback": "kubai-line:history",
	});
}

export default Component;
