import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hse6bib3x.css';
import '../../css/q/quh0i9-oh.css';
import '../../css/e/eulq8ccwu.css';
import '../../css/f/fk0on6ptg.css';
import '../../css/g/g1---ctng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hse6bib3x wm-k"/><path class="quh0i9-oh wm-a"/><path class="eulq8ccwu wm-shadow"/><path class="fk0on6ptg wm-k"/><path class="g1---ctng wm-a"/></g>`,
		"fallback": "withicons:chili-engrave",
	});
}

export default Component;
