import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pecs7dj2a.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/n6ykrrhcj.css';
import '../../css/t/te2v2gbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pecs7dj2a"/><g class="n52mgrb1s"><path class="n6ykrrhcj"/><path class="te2v2gbud"/></g></g>`,
		"fallback": "fmicon:auto-brightness-twotone",
	});
}

export default Component;
