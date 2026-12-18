import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt_thrbns.css';
import '../../css/g/gmhb34uzs.css';
import '../../css/k/kr0g9mbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jt_thrbns"/><path class="gmhb34uzs"/><path class="kr0g9mbun"/></g>`,
		"fallback": "kubai-line:ice-pop",
	});
}

export default Component;
