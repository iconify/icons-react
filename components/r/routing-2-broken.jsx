import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/togtlhb3z.css';
import '../../css/y/ys3gysbwf.css';
import '../../css/g/gypnqi39j.css';
import '../../css/i/it_edguwx.css';
import '../../css/o/ou_-ngvkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="togtlhb3z"/><path class="ys3gysbwf"/><path class="gypnqi39j"/><path class="it_edguwx"/><path class="ou_-ngvkq"/></g>`,
		"fallback": "fmicon:routing-2-broken",
	});
}

export default Component;
