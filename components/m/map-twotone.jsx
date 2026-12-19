import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qypexmbyv.css';
import '../../css/n/nz845-bfo.css';
import '../../css/m/mramiss7a.css';
import '../../css/p/pse8hpf-c.css';
import '../../css/u/u2y8rccyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qypexmbyv"/><path class="nz845-bfo"/><path class="mramiss7a"/><path class="pse8hpf-c"/><path class="u2y8rccyd"/></g>`,
		"fallback": "fmicon:map-twotone",
	});
}

export default Component;
