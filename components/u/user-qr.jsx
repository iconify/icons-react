import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/d/de2qrel7t.css';
import '../../css/q/qlfsn2bsj.css';
import '../../css/h/howw7w3bc.css';
import '../../css/f/f730amb9b.css';
import '../../css/d/d39wswb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="de2qrel7t"/><rect class="qlfsn2bsj"/><rect class="howw7w3bc"/><rect class="f730amb9b"/><circle class="d39wswb5b"/></g>`,
		"fallback": "nodo:user-qr",
	});
}

export default Component;
