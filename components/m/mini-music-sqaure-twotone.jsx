import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/h386iwsom.css';
import '../../css/w/wuyvu4bia.css';
import '../../css/q/q-7o_-z3a.css';
import '../../css/q/qzorpmbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pglv0okqw"/><g class="n52mgrb1s"><path class="h386iwsom"/><path class="wuyvu4bia"/><path class="q-7o_-z3a"/><path class="qzorpmbif"/></g></g>`,
		"fallback": "fmicon:mini-music-sqaure-twotone",
	});
}

export default Component;
