import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/z/zqwtcs8mp.css';
import '../../css/r/ryxllpber.css';
import '../../css/h/h1bwwlblo.css';
import '../../css/r/rl0clxb8n.css';
import '../../css/c/cs7ewk2ix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="zqwtcs8mp"/><path class="ryxllpber"/><path class="h1bwwlblo"/><path class="rl0clxb8n"/><path class="cs7ewk2ix"/></g>`,
		"fallback": "kubai-line:lifebuoy",
	});
}

export default Component;
