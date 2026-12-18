import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqyw9wbbj.css';
import '../../css/p/pchj4na_n.css';
import '../../css/l/lmhc84bjv.css';
import '../../css/q/q4z6fmjwp.css';
import '../../css/n/n2he7vj4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xqyw9wbbj"/><path class="pchj4na_n"/><circle class="lmhc84bjv"/><path class="q4z6fmjwp"/><line x1="12" x2="12" y1="17" y2="18.75"/><circle class="n2he7vj4w"/></g>`,
		"fallback": "nodo:cuckoo-clock",
	});
}

export default Component;
