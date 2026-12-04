import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi12bsetm.css';
import '../../css/c/ctdm7bbgc.css';
import '../../css/w/wcymfdblp.css';
import '../../css/c/ch47gja8c.css';
import '../../css/j/j6l4vprqe.css';
import '../../css/i/ia-c-gbmv.css';
import '../../css/k/k8emorbky.css';
import '../../css/o/oaq72w-tx.css';
import '../../css/l/lxs753b9z.css';
import '../../css/h/hla88qbey.css';

const viewBox = {"width":57,"height":54};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="bi12bsetm"><path class="ctdm7bbgc"/><path class="wcymfdblp"/><path class="ch47gja8c"/><path class="j6l4vprqe"/><path class="ia-c-gbmv"/><path class="k8emorbky"/><path class="oaq72w-tx"/><path class="lxs753b9z"/><path class="hla88qbey"/></g>`,
		"fallback": "thesvg-color:kubearmor",
	});
}

export default Component;
