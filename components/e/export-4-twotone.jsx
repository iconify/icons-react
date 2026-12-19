import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/wad_7-cki.css';
import '../../css/n/nipv2s65c.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="wad_7-cki"/><path class="nipv2s65c"/></g><path class="thqu6wrlm"/></g>`,
		"fallback": "fmicon:export-4-twotone",
	});
}

export default Component;
