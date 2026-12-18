import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lpbke5bhb.css';
import '../../css/w/wi-1fbvue.css';
import '../../css/l/lloyfk14i.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/g/glcerlcue.css';
import '../../css/y/yxybbabni.css';
import '../../css/r/rfmykkbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="lpbke5bhb"/><path class="wi-1fbvue"/><path class="lloyfk14i"/><path class="pp3lscbpq"/><path class="glcerlcue"/><path class="yxybbabni"/><path class="rfmykkbjk"/></g>`,
		"fallback": "biskit:apartment-town",
	});
}

export default Component;
