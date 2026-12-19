import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cfqzc2bra.css';
import '../../css/w/w7yr7nbkq.css';
import '../../css/u/ugmp50xzy.css';
import '../../css/r/rupg820cs.css';
import '../../css/e/ekdrvhbgb.css';
import '../../css/f/fmz6scbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cfqzc2bra"/><path class="w7yr7nbkq"/><path class="ugmp50xzy"/></g><path class="rupg820cs"/><path class="ekdrvhbgb"/><path class="fmz6scbjd"/></g>`,
		"fallback": "fmicon:document-sketch-duotone",
	});
}

export default Component;
