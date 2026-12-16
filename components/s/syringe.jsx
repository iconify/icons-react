import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z7bbc9kan.css';
import '../../css/g/g7pfdfbzq.css';
import '../../css/b/bwayknbgt.css';
import '../../css/n/nckzetbjj.css';
import '../../css/s/s1vtn9bnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="z7bbc9kan"/><path class="g7pfdfbzq wm-shine"/><path class="bwayknbgt wm-k"/><path class="nckzetbjj wm-a"/><path class="s1vtn9bnk wm-deco"/></g>`,
		"fallback": "withicons-kawaii:syringe",
	});
}

export default Component;
