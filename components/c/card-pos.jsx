import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cks-eebyy.css';
import '../../css/w/wt5ktwk0p.css';
import '../../css/w/w8kwkrbnl.css';
import '../../css/u/un126vbte.css';
import '../../css/q/qi4us4gvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cks-eebyy"/><path class="wt5ktwk0p"/><path class="w8kwkrbnl"/><path class="un126vbte"/><path class="qi4us4gvu"/></g>`,
		"fallback": "fmicon:card-pos",
	});
}

export default Component;
