import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r1xlcabjf.css';
import '../../css/n/n28m43kgm.css';
import '../../css/h/hxtb2s47r.css';
import '../../css/n/nj0bl2b6j.css';
import '../../css/k/kr-1s72_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r1xlcabjf"/><path class="n28m43kgm"/><path class="hxtb2s47r"/><path class="nj0bl2b6j"/><path class="kr-1s72_p"/></g>`,
		"fallback": "kubai-line:alarm-clock",
	});
}

export default Component;
