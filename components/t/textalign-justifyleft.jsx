import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adtiq9pim.css';
import '../../css/n/nm3ax4ust.css';
import '../../css/g/gwhcamb_k.css';
import '../../css/b/btql67bfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adtiq9pim"/><path class="nm3ax4ust"/><path class="gwhcamb_k"/><path class="btql67bfy"/></g>`,
		"fallback": "fmicon:textalign-justifyleft",
	});
}

export default Component;
