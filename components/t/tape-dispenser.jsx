import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkg-91izz.css';
import '../../css/a/ar4xtlbll.css';
import '../../css/k/knh1ebcoz.css';
import '../../css/p/pvhis3buq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jkg-91izz"/><circle class="ar4xtlbll"/><path class="knh1ebcoz"/><rect class="pvhis3buq"/></g>`,
		"fallback": "nodo:tape-dispenser",
	});
}

export default Component;
