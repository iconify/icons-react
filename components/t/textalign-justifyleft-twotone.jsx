import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qal2o1d4x.css';
import '../../css/n/nm3ax4ust.css';
import '../../css/b/blr7cbc5n.css';
import '../../css/b/btql67bfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qal2o1d4x"/><path class="nm3ax4ust"/><path class="blr7cbc5n"/><path class="btql67bfy"/></g>`,
		"fallback": "fmicon:textalign-justifyleft-twotone",
	});
}

export default Component;
