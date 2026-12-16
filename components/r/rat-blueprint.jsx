import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/rnniw8bis.css';
import '../../css/g/gjqhd6bnc.css';
import '../../css/s/sj5g-qbfa.css';
import '../../css/c/czyxzvp_v.css';
import '../../css/i/ijahflwjp.css';
import '../../css/c/csqjr2bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="rnniw8bis wm-deco"/><path class="gjqhd6bnc wm-deco"/><path class="sj5g-qbfa wm-deco"/><path class="czyxzvp_v wm-k"/><path class="ijahflwjp wm-a"/><path class="csqjr2bgx wm-a"/></g>`,
		"fallback": "withicons:rat-blueprint",
	});
}

export default Component;
