import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vvx5l5bez.css';
import '../../css/b/b4njj10-f.css';
import '../../css/c/chqmcgefu.css';
import '../../css/u/uo1vpob4j.css';
import '../../css/s/sa1q8ye8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="vvx5l5bez"/><path class="b4njj10-f"/><path class="chqmcgefu"/><path class="uo1vpob4j"/><path class="sa1q8ye8b"/></g>`,
		"fallback": "biskit:wallet-search",
	});
}

export default Component;
