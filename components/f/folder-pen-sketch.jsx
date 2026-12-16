import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p5y5albxw.css';
import '../../css/i/iz61yqbjn.css';
import '../../css/o/onz47gbjd.css';
import '../../css/b/bihmkibog.css';
import '../../css/v/v5p160bkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p5y5albxw"/><path class="iz61yqbjn wm-k"/><path class="onz47gbjd wm-s"/><path class="bihmkibog wm-k"/><path class="v5p160bkm wm-s"/></g>`,
		"fallback": "withicons:folder-pen-sketch",
	});
}

export default Component;
