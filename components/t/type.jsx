import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gz74dul-u.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/a/abzmxfpad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gz74dul-u"/><path class="lxqdbpbzn"/><path class="abzmxfpad"/></g>`,
		"fallback": "kubai-line:type",
	});
}

export default Component;
