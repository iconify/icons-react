import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_dxmrock.css';
import '../../css/j/jsa0laczf.css';
import '../../css/n/n4bnh7lfu.css';
import '../../css/b/bjpcngbdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v_dxmrock"/><path class="jsa0laczf"/><path class="n4bnh7lfu"/><path class="bjpcngbdj"/></g>`,
		"fallback": "kubai-line:stopwatch",
	});
}

export default Component;
