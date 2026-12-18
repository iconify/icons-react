import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xsmdl50ww.css';
import '../../css/g/gb_8-f8re.css';
import '../../css/p/prb5tmuvx.css';
import '../../css/g/g8nhez9aa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xsmdl50ww"/><path class="gb_8-f8re"/><path class="prb5tmuvx"/><path class="g8nhez9aa"/></g>`,
		"fallback": "kubai-line:luggage",
	});
}

export default Component;
