import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eqw_60bvt.css';
import '../../css/x/xs8qqdbgj.css';
import '../../css/z/z6nv5gnwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eqw_60bvt"/><path class="xs8qqdbgj"/><path class="z6nv5gnwi"/></g>`,
		"fallback": "kubai-line:airplay-audio",
	});
}

export default Component;
