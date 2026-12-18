import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wxcab0mgu.css';
import '../../css/q/q79bg_b9w.css';
import '../../css/m/mnly4jq0w.css';
import '../../css/u/ucd5nr6yu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wxcab0mgu"/><path class="q79bg_b9w"/><path class="mnly4jq0w"/><path class="ucd5nr6yu"/></g>`,
		"fallback": "kubai-line:timer-reset",
	});
}

export default Component;
