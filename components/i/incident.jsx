import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btaoc9a1w.css';
import '../../css/f/f3tr6f2ya.css';
import '../../css/e/ekpdw-ouy.css';
import '../../css/q/qi-i92m7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btaoc9a1w"/><rect class="f3tr6f2ya"/><line x1="12" x2="12" y1="8.75" y2="11.75"/><circle class="ekpdw-ouy"/><line x1="12" x2="12" y1="2.75" y2="4.25"/><path class="qi-i92m7x"/></g>`,
		"fallback": "nodo:incident",
	});
}

export default Component;
