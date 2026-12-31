import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ydavgn4xm.css';
import '../../css/g/g11ht6vhu.css';
import '../../css/x/xj4-9196t.css';
import '../../css/h/h_tsn8bxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ydavgn4xm"/><path class="g11ht6vhu"/><path class="xj4-9196t"/><circle class="h_tsn8bxt"/></g>`,
		"fallback": "lucide:banknote-arrow-bend-up-left",
	});
}

export default Component;
