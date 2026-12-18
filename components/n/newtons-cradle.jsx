import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ltfo8rbky.css';
import '../../css/d/d6445rb9a.css';
import '../../css/p/pvfzipbma.css';
import '../../css/c/cnomp2b_h.css';
import '../../css/l/ldodo1bnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="20.5" y1="5.5" y2="5.5"/><path class="ltfo8rbky"/><circle class="d6445rb9a"/><line x1="11.5" x2="11.5" y1="5.5" y2="14.75"/><line x1="15" x2="15" y1="5.5" y2="14.75"/><line x1="18.5" x2="18.5" y1="5.5" y2="14.75"/><circle class="pvfzipbma"/><circle class="cnomp2b_h"/><circle class="ldodo1bnr"/></g>`,
		"fallback": "nodo:newtons-cradle",
	});
}

export default Component;
