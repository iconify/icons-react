import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l1elmqbnz.css';
import '../../css/q/qacpp6n-y.css';
import '../../css/p/pjdvedsrx.css';
import '../../css/c/cd5mfpgqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l1elmqbnz"/><path class="qacpp6n-y"/><path class="pjdvedsrx"/><path class="cd5mfpgqy"/></g>`,
		"fallback": "fmicon:ranking-support-like-question-broken",
	});
}

export default Component;
