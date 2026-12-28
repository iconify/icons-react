import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sh2etnj_a.css';
import '../../css/l/lgp76nbtt.css';
import '../../css/f/fde-1-t2d.css';
import '../../css/b/bbyftkjip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sh2etnj_a"/><path class="lgp76nbtt"/><path class="fde-1-t2d"/><path class="bbyftkjip"/></g>`,
		"fallback": "kubai-line:snail",
	});
}

export default Component;
