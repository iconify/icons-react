import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nmabhdc4u.css';
import '../../css/j/jpfw8u95b.css';
import '../../css/k/kxtfukbcj.css';
import '../../css/x/xk5f1kbxn.css';
import '../../css/i/i09hr_mwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nmabhdc4u"/><path class="jpfw8u95b"/><circle class="kxtfukbcj"/><circle class="xk5f1kbxn"/><path class="i09hr_mwi"/></g>`,
		"fallback": "nodo:steam-train",
	});
}

export default Component;
