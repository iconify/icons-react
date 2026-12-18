import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/f/fcz3-wtnx.css';
import '../../css/q/q-9nypbtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="we_qcx-bt"/><path class="fcz3-wtnx"/><path class="q-9nypbtt"/></g>`,
		"fallback": "biskit:git-commit",
	});
}

export default Component;
