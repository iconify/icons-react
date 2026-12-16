import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c3k32-waj.css';
import '../../css/g/g8i6o_bir.css';
import '../../css/q/qata3ccnq.css';
import '../../css/p/pl6uhm4xz.css';
import '../../css/n/nprzhbu1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c3k32-waj wm-k"/><path class="g8i6o_bir wm-k"/><path class="qata3ccnq wm-k"/><path class="pl6uhm4xz wm-k"/><path class="nprzhbu1m wm-k"/></g>`,
		"fallback": "withicons:avatar-dino-sketch",
	});
}

export default Component;
