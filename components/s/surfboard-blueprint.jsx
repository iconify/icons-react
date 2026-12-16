import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/azoaa0baj.css';
import '../../css/n/nvgeeibwv.css';
import '../../css/l/lls0wtf3s.css';
import '../../css/o/oy5ckrbra.css';
import '../../css/h/hdf3gcbyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="azoaa0baj wm-deco"/><path class="nvgeeibwv wm-k"/><path class="lls0wtf3s wm-a"/><path class="oy5ckrbra wm-k"/><path class="hdf3gcbyi wm-k"/></g>`,
		"fallback": "withicons:surfboard-blueprint",
	});
}

export default Component;
